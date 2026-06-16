#include <iostream>
#include <string>
using namespace std;

int main() {
    string sentence = "Hello, how are you?";
    int word_count = 1; // assume that the sentence has at least one word
    
    for(int i = 0; i < sentence.length(); i++) {
        if(sentence[i] == ' ') {
            word_count++;
        }
    }
    
    cout << word_count << " word(s)" << endl;
    return 0;
}
