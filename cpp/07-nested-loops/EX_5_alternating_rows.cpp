#include <iostream>
using namespace std;

int main()
{
    cout << endl;

    cout << "Alternating Columns" << endl;
    for(int r=1; r<=7; ++r) {
        for(int c=1; c<=7; ++c) {
            if(c%2==0)          // if the column is even
                cout << "X ";
            else                // if the column is odd
                cout << "* ";
        }
        cout << "\n";
    }
    cout << "\n";

    cout << "Coordinates (i,j)" << endl;
    for(int r=1; r<=7; ++r) {
        for(int c=1; c<=7; ++c) {
            if(c%2==0)
                cout << r << "*" << c << "  ";
            else
                cout << "...  ";
        }
        cout << "\n";
    }

    cout << endl;
    return 0;
}
