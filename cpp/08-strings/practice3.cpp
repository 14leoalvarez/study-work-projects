#include <iostream>
using namespace std;

int main( ) {
    cout << endl;

    string s1="this isQCC!";

    cout<<s1<<endl;

    s1.insert(7, " ");

    cout<<s1<<endl;

    s1.replace(0,1, "T");

    cout<<s1<<endl;

    s1.replace(11,1, "");

    cout<<s1<<endl;

    s1.replace(8,3, "the City University of New York");

    cout<<s1<<endl;

    s1.append(".");
    cout<<s1<< endl;

    return 0;

}



