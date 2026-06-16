#include<iostream>
using namespace std;

int main(){


cout<<endl;

int DIM;
cout<<"Enter a Value: ";

cin>> DIM;

for(int r=1; r<=DIM; r++){
    for(int c=1; c<=2*DIM-1; c++){
        if(c<=DIM+r-1 &&  c>=DIM-r+1){
        
        
            cout<<"X";
        }
        
        else{
             cout<< " ";
        }
        

}
cout<<endl;
}
cout<<endl;
return 0;
}