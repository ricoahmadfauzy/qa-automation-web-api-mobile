export async function swipeUp(driver) {
  const { width, height } = await driver.getWindowSize();

  await driver.performActions([
    {
      type: 'pointer',
      id: 'finger1',
      parameters: {
        pointerType: 'touch',
      },
      actions: [
        {
          type: 'pointerMove',
          duration: 0,
          x: width / 2,
          y: height * 0.8,
        },
        {
          type: 'pointerDown',
          button: 0,
        },
        {
          type: 'pause',
          duration: 500,
        },
        {
          type: 'pointerMove',
          duration: 1000,
          x: width / 2,
          y: height * 0.15,
        },
        {
          type: 'pointerUp',
          button: 0,
        },
      ],
    },
  ]);

  await driver.releaseActions();

  await driver.pause(1000);
}

export async function swipeDown(driver) {
  const { width, height } = await driver.getWindowSize();

  await driver.performActions([
    {
      type: 'pointer',
      id: 'finger1',
      parameters: {
        pointerType: 'touch',
      },
      actions: [
        {
          type: 'pointerMove',
          duration: 0,
          x: width / 2,
          y: height * 0.15,
        },
        {
          type: 'pointerDown',
          button: 0,
        },
        {
          type: 'pause',
          duration: 500,
        },
        {
          type: 'pointerMove',
          duration: 1000,
          x: width / 2,
          y: height * 0.8,
        },
        {
          type: 'pointerUp',
          button: 0,
        },
      ],
    },
  ]);

  await driver.releaseActions();

  await driver.pause(1000);
}