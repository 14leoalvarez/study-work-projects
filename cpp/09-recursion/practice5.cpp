#include <iostream>
using namespace std;

void printSummations(int n) {
    if (n == 1) {
        cout << n << endl;
        return;
    } 
       int total = 0;
        for (int i = 1; i <= n; i++) {
            total += i;  // Iterate to calculate the summation of the current value
        

        }

        cout << total << endl;
        printSummations(n - 1);  // Recurse to count n to 1
    }


int main() {
    int n;
    cout << "Enter a positive integer: ";
    cin >> n;

    printSummations(n);

    return 0;
}