#include "OfflineController.h"
#include "../utils/Response.h"
#include <nlohmann/json.hpp>

void OfflineController::bundle(const drogon::HttpRequestPtr&, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    // 返回建议预取的接口与静态资源（示例）
    nlohmann::json assets = {
        "/api/bio?page=0&size=20",
        "/api/bio/BIO-0001",
        "/api/bio/BIO-0002"
    };
    cb(okJson({{"assets", assets}}));
}
