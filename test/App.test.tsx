import App from "@/App";
import { cleanup, render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import path from "path";
import * as fs from "fs";
import { beforeEach, expect, test } from "vitest";

beforeEach(() => {
  cleanup();
});

test("loads App", () => {
  render(<App />);

  expect(screen.getByText("Meter Processor")).toBeTruthy();
});

test("uploads interval length of 30 csv successfully", async () => {
  render(<App />);
  const uploadFileButton = screen.getByTestId("upload-file-button");
  expect(uploadFileButton).toBeTruthy();

  // Read the real file from disk
  const filePath = path.resolve(
    __dirname,
    "./csv/happy-flow/NEM12-interval-30.csv",
  );
  const fileBuffer = fs.readFileSync(filePath);
  const csvFile = new File([fileBuffer], "NEM12-interval-30.csv", {
    type: "text/csv",
  });

  const user = userEvent.setup();
  await user.upload(uploadFileButton, csvFile);

  const uploadedElement = await screen.findByTestId("file-uploaded");
  expect(uploadedElement).toBeTruthy();
});

test("uploads interval length of 30 csv, and populate sql statements in panel", async () => {
  render(<App />);
  const uploadFileButton = screen.getByTestId("upload-file-button");
  expect(uploadFileButton).toBeTruthy();

  // Read the real file from disk
  const filePath = path.resolve(
    __dirname,
    "./csv/happy-flow/NEM12-interval-30.csv",
  );
  const fileBuffer = fs.readFileSync(filePath);
  const csvFile = new File([fileBuffer], "NEM12-interval-30.csv", {
    type: "text/csv",
  });

  const user = userEvent.setup();
  await user.upload(uploadFileButton, csvFile);

  const uploadedElement = await screen.findByTestId("file-uploaded");
  expect(uploadedElement).toBeTruthy();

  const processButton = screen.getByText("Process File");
  await user.click(processButton);

  const sqlStatementsField = await screen.findAllByTestId("sql-statements");
  expect(sqlStatementsField).toBeTruthy();
});
