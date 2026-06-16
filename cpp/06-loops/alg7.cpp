#include <iostream>
using namespace std;

int main() {
    string input_string;
    cout << "Enter a string: ";
    getline(cin, input_string);
    
    string reversed_string = "";
    for(int i = input_string.length() - 1; i >= 0; i--) {
        reversed_string += input_string[i];
    }
    
    cout << reversed_string << endl;
    return 0;
}