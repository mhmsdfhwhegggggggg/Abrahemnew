import { Router, type IRouter } from "express";
import healthRouter from "./health";
import settingsRouter from "./settings";
import investorsRouter from "./investors";
import packagesRouter from "./packages";
import subscriptionsRouter from "./subscriptions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(settingsRouter);
router.use(investorsRouter);
router.use(packagesRouter);
router.use(subscriptionsRouter);

export default router;
