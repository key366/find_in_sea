#include "../FavoriteRepository.h"
#include <drogon/orm/DbClient.h>
#include <drogon/drogon.h>
#include "../Repositories.h"

class MySqlFavoriteRepository : public FavoriteRepository {
    drogon::orm::DbClientPtr client_;
public:
    MySqlFavoriteRepository() : client_(drogon::app().getDbClient("default")) {}
    void setFavorite(long long userId, const std::string& bioId, bool fav) override {
        if (fav) {
            client_->execSqlSync("INSERT IGNORE INTO favorite(user_id,bio_id) VALUES(?,?)", userId, bioId);
        } else {
            client_->execSqlSync("DELETE FROM favorite WHERE user_id=? AND bio_id=?", userId, bioId);
        }
    }
    std::vector<std::string> listFavorites(long long userId) override {
        std::vector<std::string> out;
        auto r = client_->execSqlSync("SELECT bio_id FROM favorite WHERE user_id=?", userId);
        out.reserve(r.size());
        for (auto &row : r) out.push_back(row[0].as<std::string>());
        return out;
    }
};

std::shared_ptr<FavoriteRepository> makeFavoriteRepository() {
    return std::make_shared<MySqlFavoriteRepository>();
}
