#include "../UserRepository.h"
#include <drogon/orm/DbClient.h>
#include <drogon/drogon.h>
#include "../Repositories.h"

class MySqlUserRepository : public UserRepository {
    drogon::orm::DbClientPtr client_;
public:
    MySqlUserRepository() : client_(drogon::app().getDbClient("default")) {}
    std::optional<UserRow> findByAccount(const std::string& account) override {
        auto r = client_->execSqlSync("SELECT id, account, password_hash, nickname, role FROM user WHERE account=?", account);
        if (r.empty()) return std::nullopt;
        auto &row = r.front();
        return UserRow{ row[0].as<long long>(), row[1].as<std::string>(), row[2].as<std::string>(), row[3].as<std::string>(), row[4].as<std::string>() };
    }
    std::optional<UserRow> getById(long long id) override {
        auto r = client_->execSqlSync("SELECT id, account, password_hash, nickname, role FROM user WHERE id=?", id);
        if (r.empty()) return std::nullopt;
        auto &row = r.front();
        return UserRow{ row[0].as<long long>(), row[1].as<std::string>(), row[2].as<std::string>(), row[3].as<std::string>(), row[4].as<std::string>() };
    }
};

std::shared_ptr<UserRepository> makeUserRepository() {
    return std::make_shared<MySqlUserRepository>();
}
