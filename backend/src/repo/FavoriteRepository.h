#pragma once
#include <string>
#include <vector>

class FavoriteRepository {
public:
    virtual ~FavoriteRepository() = default;
    virtual void setFavorite(long long userId, const std::string& bioId, bool fav) = 0;
    virtual std::vector<std::string> listFavorites(long long userId) = 0;
};