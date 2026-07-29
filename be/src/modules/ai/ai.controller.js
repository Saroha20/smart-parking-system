const aiService = require("./ai.service");
const parkingSessionService = require("../parkingSession/parkingSession.service");

const detectPlate = async (req, res, next) => {
    try {

        const ai = await aiService.detectPlate(req.file.path);

        const parking = await parkingSessionService.vehicleEntry({
            plateNumber: ai.data.plateNumber,
            vehicleType: ai.data.vehicleType
        });

        return res.json({
            success: true,
            ai,
            parking
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    detectPlate
};