#include <iostream>
using namespace std;

int main() {
    string filename = "Make this filename web friendly.txt";
    
    for(int i = 0; i < filename.length(); i++) { //iterate from first to last element (s.length()-1)
        if(filename[i] == ' ') {                //
            filename[i] = '_';
        }
    }
    
    cout << filename << endl;
    return 0;
}