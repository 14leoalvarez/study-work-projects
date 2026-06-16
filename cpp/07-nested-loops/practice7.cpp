#include <iostream>
using namespace std;

int main() {
    cout << endl;
const int DIM=15;

     for(int r=1; r<=DIM; ++r){

        for(int c=1; c<=DIM;++c){

            if((c==DIM-r-1|| c==r) && (r>=DIM/2+1))

            cout<<"X ";
        
            else 
            cout<<"0 ";

        }
        cout<<endl;

     }
     cout<<endl;
     return 0;

}