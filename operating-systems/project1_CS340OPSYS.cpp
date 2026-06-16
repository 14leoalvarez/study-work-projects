// Filename: project1_CS340OPSYS.cpp


#include <iostream>
#include <string>
#include <sys/types.h>
#include <sys/wait.h>
#include <fcntl.h>
#include <unistd.h>
#include <pthread.h>
#include <cstdlib>

using namespace std;

// Global variables
long *pSumArr;   // The partial sums array 

// Parameter class used for invoking pthread function
class MyParam {

public:
  MyParam(int l, int u, int i) :   lb(l), ub(u), lid(i) { };
  int getLower() { return lb;}
  int getUpper() { return ub;}
  int getLid()   { return lid;}

private:
  int lb, ub, lid;
};


void *myrunner (void *param) {
   MyParam *p = (MyParam *) param;


   int lower = p->getLower();
   int upper = p->getUpper();
   int idx   = p->getLid();

// Get the partial sum
   for (int i = lower; i < upper; ++i)
      pSumArr[idx] += i;

   string s = "Child: Thread " + to_string(idx) + " executed: " + to_string(lower) + ',' + to_string(upper) + ',' + to_string(pSumArr[idx]) + '\n';
   cout << s;

   pthread_exit(0);
}

int main(int argc, const char *argv[]) {

// Print command line arguments
   string argStr = "Parent: program started with command line arguments: ";
   for (int i = 0; i < argc; ++i) {
      argStr += argv[i];
      if (i < argc - 1) argStr += " ";
   }
   argStr += "\n";
   cout << argStr;

// Determine number of pairs from command line arguments
   int numPairs = (argc - 1) / 2;

// Parse lower and upper bounds from command line arguments
   int *lowers = new int[numPairs];
   int *uppers = new int[numPairs];
   for (int i = 0; i < numPairs; ++i) {
      lowers[i] = atoi(argv[1 + 2 * i]);
      uppers[i] = atoi(argv[2 + 2 * i]);
   }

// Create pipe1 (parent writes, child reads) and pipe2 (child writes, parent reads)
   int fd1[2];  // pipe1
   int fd2[2];  // pipe2

   if (pipe(fd1) < 0) {
      write(STDERR_FILENO, "Parent: Pipe1 failed\n", 21);
      return 1;
   }
   if (pipe(fd2) < 0) {
      write(STDERR_FILENO, "Parent: Pipe2 failed\n", 21);
      return 1;
   }

   cout << "Parent: pipes created." << endl;

// Flush stdout before fork to avoid duplicate buffered output
   cout.flush();

// Fork a child process
   pid_t pid = fork();

   if (pid < 0) {
      write(STDERR_FILENO, "Parent: Can't fork the process\n", 31);
      return 2;
   }
   else if (pid == 0) {   // child process' code branch

      cout << "Child: after fork()." << endl;

      // Close unused pipe ends
      close(fd1[1]);   
      close(fd2[0]);  

      // Read numPairs and bound pairs from pipe1
      int nPairs;
      read(fd1[0], &nPairs, sizeof(int));

      int *cLowers = new int[nPairs];
      int *cUppers = new int[nPairs];
      for (int i = 0; i < nPairs; ++i) {
         read(fd1[0], &cLowers[i], sizeof(int));
         read(fd1[0], &cUppers[i], sizeof(int));
      }
      close(fd1[0]);

      // Print what was consumed from pipe1
      string consumed = "Child: consumed lower and upper bound pairs from pipe1: ";
      for (int i = 0; i < nPairs; ++i) {
         consumed += "(" + to_string(cLowers[i]) + "," + to_string(cUppers[i]) + ")";
      }
      consumed += "\n";
      cout << consumed;

      // Allocate partial sum array
      pSumArr = new long[nPairs]();

      // Create the parameters for each pthread
      MyParam **p = new MyParam*[nPairs];
      pthread_t *tid = new pthread_t[nPairs];
      pthread_attr_t *attr = new pthread_attr_t[nPairs];

      // Create the pthreads
      for (int i = 0; i < nPairs; ++i) {
         p[i] = new MyParam(cLowers[i], cUppers[i], i);
         pthread_attr_init(&(attr[i]));
         pthread_create(&(tid[i]), &(attr[i]), myrunner, p[i]);

         string s = "Child: Main Thread: Created thread " + to_string(i) + '\n';
         cout << s;
      }

      // Wait for pthreads to finish
      for (int i = 0; i < nPairs; ++i) {
         pthread_join(tid[i], NULL);

         string s = "Child: Main Thread: Joined thread " + to_string(i) + '\n';
         cout << s;
      }

      // Get grand total sum
      long grandTotal = 0;
      for (int i = 0; i < nPairs; ++i)
         grandTotal += pSumArr[i];

      string sumStr = "Child: Main Thread: Sum of " + to_string(cLowers[0]) + " to " + to_string(cUppers[nPairs - 1]) + " is : " + to_string(grandTotal) + '\n';
      cout << sumStr;

      // Write grand total to pipe2
      write(fd2[1], &grandTotal, sizeof(long));

      string prodStr = "Child: produced into pipe 2. The grand total sum produced = " + to_string(grandTotal) + '\n';
      cout << prodStr;

      close(fd2[1]);

      // Cleanup
      for (int i = 0; i < nPairs; ++i) delete p[i];
      delete[] p;
      delete[] tid;
      delete[] attr;
      delete[] cLowers;
      delete[] cUppers;
      delete[] pSumArr;

      int childStatus = 0;
      string termStr = "Child: terminating with status = " + to_string(childStatus) + '\n';
      cout << termStr;

      return childStatus;
   }
   else {   // parent process' code branch

      cout << "Parent: child process forked with child process id = " << pid << endl;

      // Close unused pipe ends
      close(fd1[0]);   
      close(fd2[1]);   

      // Write numPairs and bound pairs to pipe1
      write(fd1[1], &numPairs, sizeof(int));
      for (int i = 0; i < numPairs; ++i) {
         write(fd1[1], &lowers[i], sizeof(int));
         write(fd1[1], &uppers[i], sizeof(int));
      }

      // Print what was produced into pipe1
      string produced = "Parent: produced lower and upper bound pairs into pipe1: ";
      for (int i = 0; i < numPairs; ++i) {
         produced += "(" + to_string(lowers[i]) + "," + to_string(uppers[i]) + ")";
      }
      produced += "\n";
      cout << produced;

      close(fd1[1]);

      // Read grand total from pipe2
      long grandTotal;
      read(fd2[0], &grandTotal, sizeof(long));

      cout << "Parent: consumed from pipe 2. The grand total sum consumed = " << grandTotal << endl;

      close(fd2[0]);

      // Wait for child to terminate
      int status;
      if (wait(&status) == pid) {

         // Program terminated normally
         if (WIFEXITED(status)) {
            cout << "Parent: child terminated with return status = " << WEXITSTATUS(status) << endl;
         }
         // Program terminated abnormally
         else if (WIFSIGNALED(status)) {
            write(STDOUT_FILENO, "Parent: child abnormal termination\n", 35);
         }
      }
      else {
         write(STDERR_FILENO, "Parent: wait() call failed\n", 27);
         return 3;
      }

      
      delete[] lowers;
      delete[] uppers;

      cout << "Parent: program terminating." << endl;
   }

   return 0;
}
