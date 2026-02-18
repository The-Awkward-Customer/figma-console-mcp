// Batch 0: Create 4 Collections with Light/Dark modes
// Use figma_execute with timeout: 10000

// Create collections first
var colorsCollection = figma.variables.createVariableCollection('TW/Colors');
colorsCollection.renameMode(colorsCollection.modes[0].modeId, 'Light');
var colorsDarkModeId = colorsCollection.addMode('Dark');

var spacingCollection = figma.variables.createVariableCollection('TW/Spacing');
spacingCollection.renameMode(spacingCollection.modes[0].modeId, 'Light');
var spacingDarkModeId = spacingCollection.addMode('Dark');

var typographyCollection = figma.variables.createVariableCollection('TW/Typography');
typographyCollection.renameMode(typographyCollection.modes[0].modeId, 'Light');
var typographyDarkModeId = typographyCollection.addMode('Dark');

var effectsCollection = figma.variables.createVariableCollection('TW/Effects');
effectsCollection.renameMode(effectsCollection.modes[0].modeId, 'Light');
var effectsDarkModeId = effectsCollection.addMode('Dark');

return {
  collections: {
    colors: {
      id: colorsCollection.id,
      name: colorsCollection.name,
      lightModeId: colorsCollection.modes[0].modeId,
      darkModeId: colorsDarkModeId
    },
    spacing: {
      id: spacingCollection.id,
      name: spacingCollection.name,
      lightModeId: spacingCollection.modes[0].modeId,
      darkModeId: spacingDarkModeId
    },
    typography: {
      id: typographyCollection.id,
      name: typographyCollection.name,
      lightModeId: typographyCollection.modes[0].modeId,
      darkModeId: typographyDarkModeId
    },
    effects: {
      id: effectsCollection.id,
      name: effectsCollection.name,
      lightModeId: effectsCollection.modes[0].modeId,
      darkModeId: effectsDarkModeId
    }
  }
};
