#include <iostream>
using namespace std;

void countup(int n){
    if(n==1){
        cout << n <<"\n";

        return;

    }
        

     countup(n-1);
       cout<<n<<"\n";
}

int main(){
cout<<endl;

int n;

cout<<"enter a pos integer: ";

cin>>n;

countup(n);

cout<<endl;

return 0;


}