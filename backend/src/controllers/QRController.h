#pragma once
#include <drogon/HttpController.h>

class QRController : public drogon::HttpController<QRController> {
public:
    METHOD_LIST_BEGIN
    ADD_METHOD_TO(QRController::resolve, "/api/qr/{1}", drogon::Get);
    METHOD_LIST_END

    void resolve(const drogon::HttpRequestPtr& req, std::function<void (const drogon::HttpResponsePtr &)> &&callback, std::string code);
};
