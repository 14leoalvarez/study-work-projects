#include <iostream>
using namespace std;

int main() {

    long long n=1234567906;

    int numfactors=0;

    for(int i=1; i<=n; ++i){
        if(n%i==0){
            numfactors++;
        }
    }

    if(numfactors==2){
        cout<<n << " is a prime number." <<endl;

    }   else[
        cout<< n << " is not a prime number."
    ]
}