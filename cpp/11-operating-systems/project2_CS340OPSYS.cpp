// Filename: project2_CS340OPSYS.cpp
// CS340 Operating Systems - Project 2 - Spring 2026
// Multithreaded file analysis using POSIX threads, fork(), and pipes


#include <iostream>
#include <fstream>
#include <string>
#include <cstring>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>
#include <pthread.h>
#include <cstdlib>
#include <vector>
#include <sstream>

using namespace std;

// Shared data structure holding the file contents accessible by all threads
struct SharedData {
   vector<string> lines;   // each element is one line from the file
   int totalLines;
};

// Global shared data pointer (accessible by all threads in the child process)
SharedData *sharedData;

// Mutex and condition variables to enforce task ordering (Task1 -> Task2 -> Task3)
pthread_mutex_t orderMutex = PTHREAD_MUTEX_INITIALIZER;
pthread_cond_t cond2 = PTHREAD_COND_INITIALIZER;   // signals Task2 to start
pthread_cond_t cond3 = PTHREAD_COND_INITIALIZER;   // signals Task3 to start
bool task1Done = false;
bool task2Done = false;


// Task 1: Print each line of the file with its line number
void *task1_runner(void *param) {

   string output = "";
   output += "========== Task 1: Line-by-Line File Contents ==========\n";

   for (int i = 0; i < sharedData->totalLines; i++) {
      output += "Line " + to_string(i + 1) + ": " + sharedData->lines[i] + "\n";
   }

   cout << output;

   // Signal Task 2 that Task 1 is complete
   pthread_mutex_lock(&orderMutex);
   task1Done = true;
   pthread_cond_signal(&cond2);
   pthread_mutex_unlock(&orderMutex);

   pthread_exit(0);
}


// Task 2: For each line, print character count and word count
void *task2_runner(void *param) {

   // Wait for Task 1 to finish
   pthread_mutex_lock(&orderMutex);
   while (!task1Done) {
      pthread_cond_wait(&cond2, &orderMutex);
   }
   pthread_mutex_unlock(&orderMutex);

   string output = "";
   output += "\n========== Task 2: Per-Line Character and Word Counts ==========\n";

   for (int i = 0; i < sharedData->totalLines; i++) {
      string line = sharedData->lines[i];

      // Character count: count every character including spaces
      int charCount = (int)line.length();

      // Word count: split by whitespace
      int wordCount = 0;
      bool inWord = false;
      for (int j = 0; j < (int)line.length(); j++) {
         if (line[j] != ' ' && line[j] != '\t') {
            if (!inWord) {
               wordCount++;
               inWord = true;
            }
         } else {
            inWord = false;
         }
      }

      output += "Line " + to_string(i + 1) + ": Characters = " + to_string(charCount)
                + ", Words = " + to_string(wordCount) + "\n";
   }

   cout << output;

   // Signal Task 3 that Task 2 is complete
   pthread_mutex_lock(&orderMutex);
   task2Done = true;
   pthread_cond_signal(&cond3);
   pthread_mutex_unlock(&orderMutex);

   pthread_exit(0);
}


// Task 3: Print total character count, total word count, total line count
void *task3_runner(void *param) {

   // Wait for Task 2 to finish
   pthread_mutex_lock(&orderMutex);
   while (!task2Done) {
      pthread_cond_wait(&cond3, &orderMutex);
   }
   pthread_mutex_unlock(&orderMutex);

   int totalChars = 0;   // includes whitespace and newline characters
   int totalWords = 0;
   int totalLines = sharedData->totalLines;

   for (int i = 0; i < sharedData->totalLines; i++) {
      string line = sharedData->lines[i];

      // Character count per line plus 1 for the newline character
      totalChars += (int)line.length() + 1;

      // Word count
      bool inWord = false;
      for (int j = 0; j < (int)line.length(); j++) {
         if (line[j] != ' ' && line[j] != '\t') {
            if (!inWord) {
               totalWords++;
               inWord = true;
            }
         } else {
            inWord = false;
         }
      }
   }

   string output = "";
   output += "\n========== Task 3: Total File Statistics ==========\n";
   output += "Total Character Count (with whitespace including newlines) = " + to_string(totalChars) + "\n";
   output += "Total Word Count = " + to_string(totalWords) + "\n";
   output += "Total Line Count = " + to_string(totalLines) + "\n";

   cout << output;

   pthread_exit(0);
}


int main(int argc, const char *argv[]) {

   // Validate command line arguments: expect the input filename
   if (argc < 2) {
      cerr << "Usage: " << argv[0] << " <input_file>" << endl;
      return 1;
   }

   string filename = argv[1];

   cout << "Parent: program started with input file: " << filename << endl;

   // Read the file contents into a vector of strings (shared data)
   ifstream inFile(filename);
   if (!inFile.is_open()) {
      cerr << "Parent: Error - cannot open file: " << filename << endl;
      return 1;
   }

   // Store file contents in shared memory (vector of lines)
   sharedData = new SharedData();
   string line;
   while (getline(inFile, line)) {
      sharedData->lines.push_back(line);
   }
   sharedData->totalLines = (int)sharedData->lines.size();
   inFile.close();

   cout << "Parent: file read into shared memory. Total lines = " << sharedData->totalLines << endl;

   // Create pipes for parent-child communication
   // pipe1: parent writes file info, child reads
   // pipe2: child writes results, parent reads
   int fd1[2];   // pipe1
   int fd2[2];   // pipe2

   if (pipe(fd1) < 0) {
      write(STDERR_FILENO, "Parent: Pipe1 creation failed\n", 30);
      return 2;
   }
   if (pipe(fd2) < 0) {
      write(STDERR_FILENO, "Parent: Pipe2 creation failed\n", 30);
      return 2;
   }

   cout << "Parent: pipes created." << endl;

   // Flush stdout before fork to avoid duplicate buffered output
   cout.flush();

   // Fork a child process
   pid_t pid = fork();

   if (pid < 0) {
      write(STDERR_FILENO, "Parent: fork() failed\n", 22);
      return 3;
   }
   else if (pid == 0) {
      // ===== CHILD PROCESS =====

      cout << "Child: after fork()." << endl;

      // Close unused pipe ends
      close(fd1[1]);   
      close(fd2[0]);   

      // Read the number of lines from pipe1 (sent by parent)
      int numLines;
      read(fd1[0], &numLines, sizeof(int));
      cout << "Child: consumed number of lines from pipe1: " << numLines << endl;
      close(fd1[0]);

      // Create 3 POSIX threads, one for each task
      pthread_t tid[3];
      pthread_attr_t attr[3];

      // Initialize thread attributes
      for (int i = 0; i < 3; i++) {
         pthread_attr_init(&attr[i]);
      }

      cout << "Child: Main Thread: Creating 3 task threads..." << endl;

      // Create Thread 1 (Task 1: line-by-line output)
      pthread_create(&tid[0], &attr[0], task1_runner, NULL);
      cout << "Child: Main Thread: Created thread 0 (Task 1)" << endl;

      // Create Thread 2 (Task 2: per-line char and word counts)
      pthread_create(&tid[1], &attr[1], task2_runner, NULL);
      cout << "Child: Main Thread: Created thread 1 (Task 2)" << endl;

      // Create Thread 3 (Task 3: total file statistics)
      pthread_create(&tid[2], &attr[2], task3_runner, NULL);
      cout << "Child: Main Thread: Created thread 2 (Task 3)" << endl;

      // Wait for all threads to complete
      for (int i = 0; i < 3; i++) {
         pthread_join(tid[i], NULL);
         cout << "Child: Main Thread: Joined thread " << i << endl;
      }

      // Write exit status to pipe2 so parent can read it
      int childResult = 0;
      write(fd2[1], &childResult, sizeof(int));
      cout << "Child: produced result into pipe2. Exit status = " << childResult << endl;
      close(fd2[1]);

      // Cleanup shared data in child
      delete sharedData;

      cout << "Child: terminating with status = " << childResult << endl;
      return childResult;
   }
   else {
      

      cout << "Parent: child process forked with pid = " << pid << endl;

      // Close unused pipe ends
      close(fd1[0]);   
      close(fd2[1]);   

      // Write the number of lines to pipe1 for the child
      int numLines = sharedData->totalLines;
      write(fd1[1], &numLines, sizeof(int));
      cout << "Parent: produced number of lines into pipe1: " << numLines << endl;
      close(fd1[1]);

      // Read child's result from pipe2
      int childResult;
      read(fd2[0], &childResult, sizeof(int));
      cout << "Parent: consumed from pipe2. Child result = " << childResult << endl;
      close(fd2[0]);

      // Wait for the child process to terminate
      int status;
      if (wait(&status) == pid) {
         if (WIFEXITED(status)) {
            cout << "Parent: child terminated with return status = " << WEXITSTATUS(status) << endl;
         }
         else if (WIFSIGNALED(status)) {
            write(STDOUT_FILENO, "Parent: child abnormal termination\n", 35);
         }
      }
      else {
         write(STDERR_FILENO, "Parent: wait() call failed\n", 27);
         return 4;
      }

      
      delete sharedData;

      cout << "Parent: program terminating." << endl;
   }

   return 0;
}
