#pragma once
#include <string>

class FeedbackRepository {
public:
    virtual ~FeedbackRepository() = default;
    virtual void insert(long long userId, const std::string& bioId, float confidence, bool isCorrect, const std::string& imgPath) = 0;
};