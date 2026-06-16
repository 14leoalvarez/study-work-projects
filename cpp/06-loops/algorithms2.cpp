#include <iostream>
using namespace std;


int main(){
    cout<<endl;
   
   long long n;
   cout<<"Enter a value for n: ";
   cin>>n;

   int numdigits=0;

   while(n>0){
    n=n/10;
    ++numdigits;

   }
   cout<<numdigits << " digits"<<endl;
   
return 0;



}