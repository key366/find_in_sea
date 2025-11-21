#pragma once
#include <string>
#include <vector>
#include <optional>
#include "../models/BioModel.h"

class BioRepository {
public:
    virtual ~BioRepository() = default;
    virtual std::vector<BioModel> list(int offset, int limit) = 0;
    virtual std::optional<BioModel> getById(const std::string& id) = 0;
    virtual std::vector<BioModel> search(const std::string& keyword) = 0;
    virtual bool exists(const std::string& id) = 0;
};
