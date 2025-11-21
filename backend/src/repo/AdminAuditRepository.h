#pragma once
#include <string>

class AdminAuditRepository {
public:
    virtual ~AdminAuditRepository() = default;
    virtual void addRecord(const std::string& bioId, const std::string& status, const std::string& reason) = 0;
};