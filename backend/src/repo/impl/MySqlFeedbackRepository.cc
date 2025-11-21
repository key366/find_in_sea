#include "../FeedbackRepository.h"
#include <drogon/orm/DbClient.h>
#include <drogon/drogon.h>

class MySqlFeedbackRepository : public FeedbackRepository {
    drogon::orm::DbClientPtr client_;
public:
    MySqlFeedbackRepository() : client_(drogon::app().getDbClient("default")) {}
    void insert(long long userId, const std::string& bioId, float confidence, bool isCorrect, const std::string& imgPath) override {
        client_->execSqlSync("INSERT INTO recognition_feedback(user_id,bio_id,confidence,is_correct,img_path) VALUES(?,?,?,?,?)",
                             userId, bioId, confidence, (int)isCorrect, imgPath);
    }
};
