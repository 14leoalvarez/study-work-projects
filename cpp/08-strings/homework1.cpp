#include <iostream>
using namespace std;

int main( ) {
    cout << endl;

    string first="Leo";

    string last="Alvarez";

    string name=first + " "+ last;

    cout<<"Name: "<<name<<endl;

    cout<<"Length: " <<name.length()<<endl;

    name=name.insert(4,"D " );

     cout<<"Name: "<<name<<endl;

     cout<<"Initals: "<< name[0]<<"."<<name[4]<<"."<<name[6]<<"."<<endl;
     return 0;










}