#include "QRController.h"
#include "../utils/Response.h"

void QRController::resolve(const drogon::HttpRequestPtr&, std::function<void (const drogon::HttpResponsePtr &)> &&cb, std::string code) {
    // 占位映射：EXH-1001 -> BIO-0001
    std::string bioId = (code == "EXH-1001") ? "BIO-0001" : "BIO-0002";
    cb(okJson({{"bioId", bioId}, {"mapping", code}}));
}
