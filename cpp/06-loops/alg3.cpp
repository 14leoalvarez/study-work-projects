#include <iostream>
using namespace std;


int main(){
    cout<<endl;
   
   long long n;
   cout<<"Enter a value for n: ";
   cin>>n;

   

   while(n>0){ //repeat until 0
    cout<<n%10<<"\n"; //extract the right most digit ex:234 extract 4
    n=n/10; //reduce n by a factor of 10 (remove a digit)
   
   }
  
return 0;



}
