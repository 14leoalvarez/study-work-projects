#include <iostream>
using namespace std;

int main() {
    cout << endl;
const int ROWS=8, COLS=8;

     for(int r=1; r<=ROWS; ++r){

        for(int c=1; c<=COLS;++c){

            if((c%2==0 && r%2==0)|| (c%2!=0 && r%2!=0))

            cout<<"X ";
        
            else 
            cout<<"0 ";

        }
        cout<<endl;

     }
     cout<<endl;
     return 0;

}