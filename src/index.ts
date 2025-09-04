import "reflect-metadata";
import { app, BrowserWindow, dialog, ipcMain, screen } from "electron";
import { AppDataSource } from "./db/datasource";
import handlers from "./handlers";
import "./query";
import { runAllSeeders } from "./db/runSeeders";
import { join } from "path";
import { ImportOldDatabase } from "./handlers/access/ImportOldData";
import fs from "fs";

const PDFWindow = require("electron-pdf-window");

declare const MAIN_WINDOW_WEBPACK_ENTRY: string;
declare const MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY: string;

if (require("electron-squirrel-startup")) {
  app.quit();
}

const createWindow = (): void => {
  let config = { theme: "light", manager: "", width: 1024, height: 650 };

  if (fs.existsSync("config.json")) {
    const _config = fs.readFileSync("config.json", {
      encoding: "utf-8",
      flag: "r",
    });

    config = JSON.parse(_config);
  }

  const mainWindow = new BrowserWindow({
    frame: false,
    height: 768,
    width: 1024,
    minWidth: config?.width || 1024,
    minHeight: config?.height || 650,
    icon: join(__dirname, "./assets/favicon.ico"),
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
    },
  });

  mainWindow.loadURL(MAIN_WINDOW_WEBPACK_ENTRY);

  mainWindow.removeMenu();

  // mainWindow.webContents.openDevTools();

  ipcMain.on("close", async (event, arg) => {
    mainWindow?.close();
  });

  ipcMain.on("min", async (event, arg) => {
    mainWindow?.minimize();
  });

  ipcMain.on("max", async (event, arg) => {
    if (mainWindow?.isMaximized()) {
      mainWindow.restore();
      mainWindow.webContents.send("maxState", false);
    } else {
      mainWindow?.maximize();
      mainWindow?.webContents.send("maxState", true);
    }
  });

  ipcMain.handle("open-dialog", async (event, props) => {
    const file = await dialog.showOpenDialog(mainWindow, {
      properties: ["openFile"],
      filters: [
        { name: "All Files", extensions: ["*"] },
        { name: "Access Database", extensions: ["mdb"] },
      ],
    });
    if (file.canceled) return { status: true, payload: null };

    if (file?.filePaths?.length !== 0) {
      const path = file?.filePaths[0];

      if (!path.includes("mdb"))
        return { status: false, message: "فایل نامعتبر است" };

      return { status: true, payload: { path } };
    }
  });

  ipcMain.handle("run-access", async (event, props) => {
    try {
      const res = await ImportOldDatabase(props, mainWindow);

      return res;
    } catch (err) {}
  });

  ipcMain.on("print-offish", async (_, url: string) => {
    try {
      const pdfWindow = new PDFWindow({
        with: 800,
        height: 650,
        title: "Print Preview",
      });

      pdfWindow.removeMenu();
      pdfWindow.loadURL(url);
    } catch (err) {
      console.log("error happned while loading pdf page", { err });
    }
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow.webContents.send("maxState", mainWindow.isMaximized());
    mainWindow.webContents.send("init-app-state", config);

    mainWindow.webContents.send("current-display", screen.getAllDisplays());
  });
};

app.on("ready", () => {
  AppDataSource.initialize()
    .then((x) => {
      handlers.forEach((callback, key) => {
        ipcMain.handle(key, async (_, payload: any) => {
          try {
            const _payload = await callback(payload);
            const response = {
              status: true,
              payload: _payload,
            };
            return response;
          } catch (err: any) {
            console.log({ err });
            return {
              status: false,
              message: err?.message || "unknow error happend",
            };
          }
        });
      });

      ipcMain.handle("save-app-state", async (_, payload: any) => {
        try {
          const text = JSON.stringify(payload);
          fs.writeFileSync("config.json", text, {
            encoding: "utf-8",
          });
          return "succeed";
        } catch (err) {
          return err;
        }
      });

      runAllSeeders();
    })
    .catch((err) => {});

  return createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
