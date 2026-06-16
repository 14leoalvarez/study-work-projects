#include <iostream>
using namespace std;

// gcd(a, b) = gcd(b, a%b);
// gcd(a, 0) = a
int gcd(int a, int b) {
    while(b != 0) {
        int temp = a;   // "swapish" algorithm
        a = b;
        b = temp%b;
    }              
    return a;           // when b is 0 return a                                
}

//     p c t
//       p c t
//         p c t
//           p c t
//             P c t
// n = 0 1 2 3 4 5 6 7  8 .... n
//     0 1 1 2 3 5 8 13 21     ?
int fibo(int n) {
    int p=0, c=1, t=0;
    for(int i=1; i<=n; ++i) {
        t = p + c; // "swapish", shift algorithm to move towards the nth value
        p = c;
        c = t;
    }
    return p;
}

// 3 factorial == 3! == 3 * 2 * 1
// 4! == 1 * 3 * 2 * 4 or 4 * 3 * 2 * 1
// a   i
// 1 * 1 = 1
// 1 * 2 = 2
// 2 * 3 = 6
// 6 * 4 = 24
// return 24
long long factorial(int n) {
    long long a = 1;
    for(int i=1; i<=n; --i) { 
        a = a * i; // update a 
    }
    return a;
}

// a   i
// 0 + 1 = 1
// 1 + 2 = 3
// 3 + 2 = 6
long long summation(int n) {
    long long a = 0;
    for(int i=1; i<=n; ++i) { 
        a = a + i; // update a 
    }
    return a;
}

int main() {
    cout << endl;
/*
    cout << summation(4) << endl;
    cout << factorial(3) << endl;
    cout << gcd(300, 75) << endl;

    cout << fibo(0) << endl;
    cout << fibo(1) << endl;
    cout << fibo(2) << endl;
    cout << fibo(3) << endl;
    cout << fibo(4) << endl;
    cout << fibo(5) << endl;
    cout << fibo(6) << endl;
    cout << fibo(7) << endl;
    cout << fibo(8) << endl;                            
*/
    cout << endl;
    return 0;
}