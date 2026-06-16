#include <iostream>
using namespace std;


int power(int n, int e){
    if(e==1){
        return 1;
    }
    return power(n, e-1) * n;

}
int main (){
    cout<<endl;
    int n;
    int e;
    cout <<"enter a integer: ";
    cin>>n >> e;

    cout<< power(n, e)<<endl;

    return 0;


}