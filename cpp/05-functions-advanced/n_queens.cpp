//Leo Alvarez
#include <iostream>
#include <cmath>
using namespace std;

bool ok(int q[], int c) {
    for (int i = 0; i < c; i++)
        if (q[c] == q[i] || (c - i) == abs(q[c] - q[i]))
            return false;
    return true;
}

int nqueens(int n) {
    int solutions = 0;
    int* q = new int[n];  // Dynamically creates an array of size n.

    int c = 0;
    q[0] = 0;

    while (c >= 0) {
        c++;

        if (c == n) {
            solutions++;
            c--;
        } else {
            q[c] = -1;
        }

        while (c >= 0) {
            q[c]++;
            if (q[c] == n)
                c--;
            else if (ok(q, c))
                break;
        }
    }

    delete[] q; // Delete the array

    return solutions; // Returns the number of solutions found.
}

int main() {
    int n = 12;
    for (int i = 1; i <= n; ++i)
        cout << "There are " << nqueens(i) << " solutions to the " << i << " queens problem.\n";

    return 0;
}