#include <iostream>
using namespace std;

int main() {
    cout << endl;
const int ROWS=7, COLS=20;

     for(int r=1; r<=ROWS; ++r){

        for(int c=1; c<=COLS;++c){

            if(r<=4 && c<=7)

            cout<<"* ";
            else if (r%2!=0)
            cout<<"= ";
        
            else 
            cout<<"- ";

        }
        cout<<endl;

     }
     cout<<endl;
     return 0;

}