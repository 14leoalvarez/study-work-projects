#include<iostream>
using namespace std;

int main(){


cout<<endl;

int DIM;
cout<<"Enter a Value: ";

cin>> DIM;

for(int r=1; r<=DIM; r++){ //number of rows

for(int d=1; d<=DIM; d++){ //number of horizontal diagonals

      for(int c=1; c<=DIM; c++){ //number of columns
        if(r==c){
        
        
            cout<<"X";
        }
        
        else{
             cout<< " ";
        }
      }

}
cout<<endl;
}
cout<<endl;
return 0;
}