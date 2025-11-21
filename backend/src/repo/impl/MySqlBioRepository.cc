#include "../BioRepository.h"
#include <drogon/orm/DbClient.h>
#include <drogon/drogon.h>
#include "../Repositories.h"

class MySqlBioRepository : public BioRepository {
    drogon::orm::DbClientPtr client_;
public:
    MySqlBioRepository() : client_(drogon::app().getDbClient("default")) {}
    std::vector<BioModel> list(int offset, int limit) override {
        std::vector<BioModel> out;
        auto r = client_->execSqlSync("SELECT id, cn_name, en_name, taxonomy, `desc`, img_url, audio_url FROM bio LIMIT ? OFFSET ?", limit, offset);
        for (auto &row : r) {
            BioModel b;
            b.id = row[0].as<std::string>();
            b.cnName = row[1].as<std::string>();
            b.enName = row[2].as<std::string>();
            b.taxonomy = row[3].as<std::string>();
            b.desc = row[4].as<std::string>();
            b.imgUrl = row[5].as<std::string>();
            if (!row[6].isNull()) b.audioUrl = row[6].as<std::string>();
            out.push_back(std::move(b));
        }
        return out;
    }
    std::optional<BioModel> getById(const std::string& id) override {
        auto r = client_->execSqlSync("SELECT id, cn_name, en_name, taxonomy, `desc`, img_url, audio_url FROM bio WHERE id=?", id);
        if (r.empty()) return std::nullopt;
        auto &row = r.front();
        BioModel b;
        b.id = row[0].as<std::string>();
        b.cnName = row[1].as<std::string>();
        b.enName = row[2].as<std::string>();
        b.taxonomy = row[3].as<std::string>();
        b.desc = row[4].as<std::string>();
        b.imgUrl = row[5].as<std::string>();
        if (!row[6].isNull()) b.audioUrl = row[6].as<std::string>();
        return b;
    }
    std::vector<BioModel> search(const std::string& keyword) override {
        std::vector<BioModel> out;
        std::string like = "%" + keyword + "%";
        auto r = client_->execSqlSync("SELECT id, cn_name, en_name, taxonomy, `desc`, img_url, audio_url FROM bio WHERE cn_name LIKE ? OR en_name LIKE ?", like, like);
        for (auto &row : r) {
            BioModel b;
            b.id = row[0].as<std::string>();
            b.cnName = row[1].as<std::string>();
            b.enName = row[2].as<std::string>();
            b.taxonomy = row[3].as<std::string>();
            b.desc = row[4].as<std::string>();
            b.imgUrl = row[5].as<std::string>();
            if (!row[6].isNull()) b.audioUrl = row[6].as<std::string>();
            out.push_back(std::move(b));
        }
        return out;
    }
    bool exists(const std::string& id) override {
        auto r = client_->execSqlSync("SELECT 1 FROM bio WHERE id=?", id);
        return !r.empty();
    }
};

std::shared_ptr<BioRepository> makeBioRepository() {
    return std::make_shared<MySqlBioRepository>();
}
