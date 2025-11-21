#include "../AdminAuditRepository.h"
#include <drogon/orm/DbClient.h>
#include <drogon/drogon.h>

class MySqlAdminAuditRepository : public AdminAuditRepository {
    drogon::orm::DbClientPtr client_;
public:
    MySqlAdminAuditRepository() : client_(drogon::app().getDbClient("default")) {}
    void addRecord(const std::string& bioId, const std::string& status, const std::string& reason) override {
        client_->execSqlSync("INSERT INTO admin_audit(bio_id,status,reason) VALUES(?,?,?)", bioId, status, reason);
    }
};
