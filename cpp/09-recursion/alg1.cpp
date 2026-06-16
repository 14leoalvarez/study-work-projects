#include <iostream>

using namespace std;


int sumofnum(long n){
    if(n<10){
        return n;

    }
    return sumofnum(n/10) + n%10;

}   

int main(){
    cout<<endl;
    long n;
cout<<"Enter a interger of at least threee digits: ";

cin>>n;

cout<< sumofnum(n)<<endl;

return 0;

}