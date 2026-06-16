// s. trowbridge 2020
#include <iostream>
using namespace std;


int summation(int n) {
    if(n==1) {                    // base case: when n is 1
        return 1;                 // 1: return 1 to end recursion
    }                             // recursive task:
                                  
    return summation(n-1) + n;   
}

int main( ) {
    cout << endl;

    int n;
    cout << "Enter a postive integer: ";
    cin>>n;


    cout << summation(n) <<endl;

    cout << endl;
    return 0;
}
