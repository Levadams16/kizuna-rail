import { getRouteById, getSchedulesByRoute } from '../../models/model.js';

export default async (req, res) => {
    const { routeId } = req.params;
    const details = await getRouteById(routeId);

    if (!details) {
        return res.status(404).render('errors/404', {
            title: 'Route Not Found',
            message: `No route found with ID: ${routeId}`
        });
    }

    details.schedules = await getSchedulesByRoute(routeId);

    res.render('routes/details', { 
        title: 'Route Details',
        details
    });
};