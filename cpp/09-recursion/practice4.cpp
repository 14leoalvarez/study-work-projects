#include <iostream>
using namespace std;


void reversed(string s, int length){
    if(length==1){
        cout<<s[length-1]<<"\n";
        return;
    }
    cout<<s[length-1]<<"\n";
    reversed(s, length-1);


}
int main (){
    cout<<endl;

    string s;

    cout <<"enter a string: ";

    getline(cin,s);

    reversed(s,s.length());

    return 0;


}