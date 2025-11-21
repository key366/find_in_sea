#include "RecognizeController.h"
#include "../utils/Response.h"
#include <nlohmann/json.hpp>

void RecognizeController::recognize(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    // 占位：不解析图片，直接返回固定候选
    nlohmann::json resp{
        {"candidates", {
            {{"bioId","BIO-0001"},{"confidence",0.82}},
            {{"bioId","BIO-0002"},{"confidence",0.11}}
        }},
        {"top", {{"bioId","BIO-0001"},{"confidence",0.82}}}
    };
    cb(okJson(resp));
}

void RecognizeController::feedback(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&cb) {
    // 简化接收并返回queued
    cb(okJson({{"status","queued"}}));
}
