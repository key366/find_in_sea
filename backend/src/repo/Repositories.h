#pragma once
#include "BioRepository.h"
#include "FavoriteRepository.h"
#include "UserRepository.h"
#include <memory>

// Factory helpers to obtain concrete repositories (MySQL-backed via drogon ORM)
std::shared_ptr<BioRepository> makeBioRepository();
std::shared_ptr<FavoriteRepository> makeFavoriteRepository();
std::shared_ptr<UserRepository> makeUserRepository();
