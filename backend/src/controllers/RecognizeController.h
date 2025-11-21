#pragma once
#include <drogon/HttpController.h>

class RecognizeController : public drogon::HttpController<RecognizeController> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(RecognizeController::recognize, "/api/recognize", drogon::Post);
    ADD_METHOD_TO(RecognizeController::feedback, "/api/recognize/feedback", drogon::Post);
    METHOD_LIST_END

    void recognize(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback);
    void feedback(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback);
};
