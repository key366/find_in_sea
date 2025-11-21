#pragma once
#include <string>
#include <optional>

struct UserRow {
    long long id;
    std::string account;
    std::string passwordHash;
    std::string nickname;
    std::string role; // user/admin
};

class UserRepository {
public:
    virtual ~UserRepository() = default;
    virtual std::optional<UserRow> findByAccount(const std::string& account) = 0;
    virtual std::optional<UserRow> getById(long long id) = 0;
};
