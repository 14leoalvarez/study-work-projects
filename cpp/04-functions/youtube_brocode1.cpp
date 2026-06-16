// ---------------------- Example 1 ----------------------
#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

void welcome(string user_name,int user_age) {
    cout << "Welcome to my program! "<<user_name<< endl;
    cout << "You are " << user_age <<" yo" << endl;
};

void goodbye() {
    cout << "Goodbye!" << endl;
};

int main()
{
    //functions
    string name;
    int age;

    cout << "Enter your name: " << endl;
    getline(cin, name);
    cout << "Enter your age: " << endl;
    cin >> age;

    welcome(name,age);
    goodbye();

    cout << endl;
    return 0;
}


// ---------------------- Example 2 ----------------------

#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

double add(double num1, double num2) {
    double result = num1 + num2;
    return result;
};

int main()
{
    //functions

    double number1;
    double number2;

    cout << "Enter in #1 : " << endl;
    cin >> number1;
    cout << "Enter in #2 : " << endl;
    cin >> number2;

    double result = add(number1, number2);

    cout << "Your result is: " << result << endl;

    cout << endl;
    return 0;
}