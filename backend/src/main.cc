#include <drogon/drogon.h>
#include <iostream>

int main() {
    try {
        // Force console logging for debugging
        // drogon::app().setLogToStderr(true);
        
        std::cout << "Loading config..." << std::endl;
        drogon::app().loadConfigFile("drogon.json");
        
        std::cout << "Starting run()..." << std::endl;
        drogon::app().run();
    } catch (const std::exception& e) {
        std::cerr << "Exception: " << e.what() << std::endl;
        return 1;
    }
    return 0;
}
