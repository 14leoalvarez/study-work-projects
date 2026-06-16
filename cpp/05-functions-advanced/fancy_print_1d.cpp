//Leo Alvarez
#include <iostream>
#include <cstdlib>
#include <cmath>

using namespace std;

// Function to check if placing a queen in the current column is valid
bool isValid(int q[], int col) {
    for (int i = 0; i < col; ++i)
        if (q[i] == q[col] || abs(q[col] - q[i]) == (col - i))
            return false;
    return true;
}

// Function to backtrack to the previous column
void backtrack(int &col) {
    col--;
    if (col == -1) exit(1);  // Exit the program if we have backtracked beyond column -1
}

// Function to print the chessboard
void printBoard(int q[]) {
    static int count = 0;
    count++;
    int board[8][8] = {0};  // Initialize a chessboard array with zeros
    cout << "#" << count << endl;
    for (int i = 0; i < 8; i++)
        board[q[i]][i] = 1;  // Place queens on the chessboard array

    for (int i = 0; i < 8; i++) {
        for (int j = 0; j < 8; j++)
            cout << (board[i][j] == 1 ? "Q " : ". ") << " ";  // Print 'Q' for queens, '.' for empty squares
        cout << endl;
    }
}

int main() {
    int queens[8];
    queens[0] = 0;
    int currentColumn = 1;
    bool fromBacktrack = false;

    while (true) {
        while (currentColumn < 8) {
            if (!fromBacktrack)
                queens[currentColumn] = -1;  // Initialize the row for the queen in the current column

            fromBacktrack = false;

            while (queens[currentColumn] < 8) {
                queens[currentColumn]++;
                while (queens[currentColumn] == 8) {
                    backtrack(currentColumn);  // Backtrack if we have reached the end of the column
                    queens[currentColumn]++;
                }
                if (isValid(queens, currentColumn))
                    break;  // Break if a valid position for the queen is found in the current column
            }
            currentColumn++;
        }

        // One complete solution found, print it
        printBoard(queens);
       
        backtrack(currentColumn);
        fromBacktrack = true;
    }

    return 0;
}
