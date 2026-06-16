#include <iostream>
using namespace std;

int main()
{
    cout << endl;

    cout << "Stars and Xs" << endl;
    for(int r=1; r<=7; ++r) {
        for(int c=1; c<=7; ++c) {
            if(r%2==0 && c%2==0)              // if the r AND c are even
                cout << "X ";
            else                              // if the r AND c are odd
                cout << "* ";
        }
        cout << "\n";
    }
    cout << "\n";

    cout << "Coordinates (i,j)" << endl;
    for(int r=1; r<=7; ++r) {
        for(int c=1; c<=7; ++c) {
            if(r%2==0 && c%2==0)
                cout << r << "X" << c << "  ";
            else
                cout << "...  ";
        }
        cout << "\n";
    }

    cout << endl;
    return 0;
}
