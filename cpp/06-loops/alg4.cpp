#include <iostream>
using namespace std;


int main(){
    cout<<endl;
   
   long long n;
   cout<<"Enter a value for n: ";
   cin>>n;

   long long rn=0;

   while(n>0){ //repeat until 0
  rn=rn*10=n%10; //shift current rn left by 1(ie 2 becomes 20),then sum 
                //with the extracted digit.
    n=n/10; //reduce n by a factor of 10 (remove a digit)
   
   }
  
return 0;



}
