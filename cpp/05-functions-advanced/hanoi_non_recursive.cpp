//Leo Alvarez
#include <iostream>
#include <vector>
using namespace std;

int main() {
   vector<int> towers[3];
   int n;
   cout << "Please enter the number of rings to move: ";
   cin >> n;
   cout << endl;
   // 'close' is the number of spots to move to the right to find the "closest" tower.
   // If n is odd, close = 1 and far = 2.  If n is even, the reverse.
   int close = (n % 2 == 0 ? 2 : 1), far = (n % 2 == 0 ? 1 : 2);
   int from = 0, to = close, candidate = 1, move = 0;
   
   // Initialize the towers
   for(int i = n + 1; i >= 1; --i)
      towers[0].push_back(i);
   towers[1].push_back(n + 1);
   towers[2].push_back(n + 1);
   
   while (towers[1].size() < n + 1) { // while towers[1] does not contain all of the rings
      cout << "Move #" << ++move << ": Transfer ring " << candidate << " from tower " << char(from + 'A') << " to tower " << char(to + 'A') << "\n";
      
      towers[to].push_back(towers[from].back()); // Move the ring from the "from" tower to the "to" tower.
      towers[from].pop_back();
      
      if (towers[(to + 1) % 3].back() < towers[(to + 2) % 3].back()) // Determine the "from" tower (the smallest available ring that has not just been moved).
         from = (to + 1) % 3;
      else
         from = (to + 2) % 3;
      candidate = towers[from].back();                      // The candidate is the ring on top of the "from" tower.
         
      if (towers[(from + close) % 3].back() > candidate) // Determine the "to" tower.
         to = (from + close) % 3;                   // (the closest tower on which the ring can be placed)
      else
         to = (from + far) % 3;
   }
   return 0;
}