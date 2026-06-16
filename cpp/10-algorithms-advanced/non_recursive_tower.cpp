//Leo Alvarez
#include <iostream>
#include <vector>

using namespace std;

int main() {

    vector<int> towers[3]; // three towers A,B,C represented as an array of 3 vectors
    int numRings, currentRing, toTower, fromTower, moveCount = 0; // move counts the move number
    cout << "Please enter a number of rings to move: ";
    cin >> numRings;
    cout << endl;

    // initialize the 3 towers
    for (int i = numRings + 1; i >= 1; i--)
        towers[0].push_back(i);
    towers[1].push_back(numRings + 1);
    towers[2].push_back(numRings + 1);

    // initialize towers and candidate
    fromTower = 0;
    toTower = (numRings % 2 == 1) ? 1 : 2;
    currentRing = 1;

    while (towers[1].size() < numRings + 1) { // there are still rings to transfer to tower B = towers[1]
        // write it
        cout << "Move number " << ++moveCount << ": Transfer ring " << currentRing << " from tower " << char(fromTower + 65) << " to tower " << char(toTower + 65) << endl;

        // do it: move the disks around
        // 1. Push the top of the “from” tower to the “to” tower
        // 2. Remove the ring from the “from” tower
        // get next “from tower” It’s not the most recent “to ” – so which is it?

        towers[toTower].push_back(towers[fromTower].back());
        towers[fromTower].pop_back();

        // get next “to tower” and “from tower”
        fromTower = (toTower + 1) % 3;
        toTower = (fromTower + 1) % 3;

        if (towers[fromTower].back() > towers[toTower].back())
            swap(fromTower, toTower);

        // get next candidate
        currentRing = towers[fromTower].back(); // it’s on the top of the current “from tower”
    }

    return 0;
}









