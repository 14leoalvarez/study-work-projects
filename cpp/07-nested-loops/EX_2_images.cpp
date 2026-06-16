// (c) S. Trowbridge 2020
#include <iostream>
using namespace std;

int main() {
    cout << endl;

    cout << "R x C\n";
    for(int r=1; r<=3; ++r) {        // print three rows (1,2,3)
        for(int c=1; c<=4; ++c) {    // print four columns (1,2,3,4)
            cout << "* ";
        }
        cout << "\n";
    }
    cout << "\n";

    cout << "Coordinates (i,j)\n";
    for(int r=1; r<=3; ++r) {
        for(int c=1; c<=4; ++c) {
            cout << r << "," << c << "  ";
        }
        cout << "\n";
    }

    cout << endl;
    return 0;
}
