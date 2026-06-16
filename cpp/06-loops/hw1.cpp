#include<iostream>
using namespace std;

int main() {
    int input;
    cout << "Enter an integer between 1 and 100,000 inclusive: ";

    while (true) { // repeat until the break statement is executed
        cin >> input;
        if (input >= 1 && input <= 100000) { // exit when input is between 1 and 100000 inclusive
            break;
        } else { // otherwise repeat the question
            cout << "Enter an integer between 1 and 100,000 inclusive: ";
        }
    }

    int sum = 0;
    while (input > 0) {
        sum = sum + input % 10; // add the current least significant digit to the sum 
        input = input/ 10; // remove the least significant digit
    }

    cout << "The sum of all digits is: " << sum << endl;
    return 0;
}