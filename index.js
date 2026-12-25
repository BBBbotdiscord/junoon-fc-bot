require('dotenv').config();
const fs = require('fs');
const path = require('path');
const {
  Client,
  GatewayIntentBits,
  Events,
  ActivityType,
  MessageFlags,
  AttachmentBuilder,
  ContainerBuilder,
  SectionBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MediaGalleryBuilder,
  MediaGalleryItemBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  StringSelectMenuOptionBuilder,
  ButtonBuilder,
  ButtonStyle
} = require('discord.js');

const tacticsData = require('./tacticsData');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CLUB_GOLD = 0xd4af37;

function getAssetAttachment(fileName) {
  const filePath = path.join(__dirname, 'assets', fileName);
  if (fs.existsSync(filePath)) {
    return new AttachmentBuilder(filePath, { name: fileName });
  }
  return null;
}

function createPositionDropdown(customId, placeholder) {
  const options = Object.values(tacticsData).map((pos) =>
    new StringSelectMenuOptionBuilder()
      .setLabel(pos.label)
      .setDescription(`Lane: ${pos.lane}`.slice(0, 100))
      .setValue(pos.code)
      .setEmoji(pos.emoji)
  );

  return new ActionRowBuilder().addComponents(
    new StringSelectMenuBuilder()
      .setCustomId(customId)
      .setPlaceholder(placeholder)
      .addOptions(options)
  );
}

// 1. Permanent Master Tactics Board for #match-tactics
function buildMasterBoardPayload() {
  const files = [];
  const crestFile = getAssetAttachment('crest.png');
  if (crestFile) files.push(crestFile);

  const container = new ContainerBuilder().setAccentColor(CLUB_GOLD);

  if (crestFile) {
    container.addSectionComponents((section) =>
      section
        .addTextDisplayComponents(
          new TextDisplayBuilder().setContent(
            '# JUNOON FC • MATCHDAY TACTICAL BOARD\n**Formation:** `3-5-2`  |  **Game:** `EA FC 27 Pro Clubs`'
          ),
          new TextDisplayBuilder().setContent(
            'Select your assigned position below to open your private **Tactical Tablet** with your operating lane, EA FC 27 Player Role, pitch map, and phase instructions.'
          )
        )
        .setThumbnailAccessory((thumb) =>
          thumb
            .setURL('attachment://crest.png')
            .setDescription('JUNOON FC Official Crest')
        )
    );
  } else {
    container.addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '# JUNOON FC • MATCHDAY TACTICAL BOARD\n**Formation:** `3-5-2`  |  **Game:** `EA FC 27 Pro Clubs`\n\nSelect your assigned position below to open your private **Tactical Tablet** with your operating lane, EA FC 27 Player Role, pitch map, and phase instructions.'
      )
    );
  }

  container
    .addSeparatorComponents((sep) =>
      sep.setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        '**5-LANE PITCH DISCIPLINE**\n• **Width:** RM & LM hold touchline corridors; never leave both flanks exposed.\n• **Rest Defence:** CCB + 1 CDM stay locked behind the ball during attacks.\n• **Half-Spaces:** RCB/LCB cover wide channels; CAM & STs exploit pockets.'
      )
    )
    .addSeparatorComponents((sep) =>
      sep.setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    )
    .addActionRowComponents(
      createPositionDropdown(
        'tactics_select_pos',
        '⚽ Select your JUNOON FC 3-5-2 position...'
      )
    );

  return {
    components: [container],
    files,
    flags: MessageFlags.IsComponentsV2
  };
}

// 2. Interactive Ephemeral Tactical Tablet per Position & Phase
function buildTacticalTabletPayload(posKey, activePhase = 'in') {
  const pos = tacticsData[posKey] || tacticsData.ccb;
  const files = [];

  const crestFile = getAssetAttachment('crest.png');
  if (crestFile) files.push(crestFile);

  const pitchFile = getAssetAttachment(pos.pitchFile);
  if (pitchFile) files.push(pitchFile);

  const phaseTitles = {
    in: '⚽ PHASE 1: IN POSSESSION (BUILD-UP & ATTACK)',
    out: '🛡️ PHASE 2: OUT OF POSSESSION (PRESS & SHAPE)',
    planb: '🔄 PHASE 3: LATE-GAME PLAN B (75+ MIN SHIFT)'
  };

  const phaseBullets =
    activePhase === 'out'
      ? pos.outOfPossession
      : activePhase === 'planb'
      ? pos.planB
      : pos.inPossession;

  const formattedBullets = phaseBullets.map((item) => `• ${item}`).join('\n');

  const container = new ContainerBuilder().setAccentColor(CLUB_GOLD);

  // Header Section with Club Crest
  const headerText = new TextDisplayBuilder().setContent(
    `## ${pos.emoji} ${pos.label.toUpperCase()}\n**EA FC 27 Role:** \`${pos.fc27Role}\`\n**Key PlayStyles+:** \`${pos.playstyles}\``
  );
  const zoneText = new TextDisplayBuilder().setContent(
    `**Occupied Lane:** ${pos.lane}\n**Active Zone:** ${pos.zone}`
  );

  if (crestFile) {
    container.addSectionComponents((section) =>
      section
        .addTextDisplayComponents(headerText, zoneText)
        .setThumbnailAccessory((thumb) =>
          thumb
            .setURL('attachment://crest.png')
            .setDescription('JUNOON FC Crest')
        )
    );
  } else {
    container.addTextDisplayComponents(headerText, zoneText);
  }

  // Individual Position Pitch Map (if uploaded in /assets)
  if (pitchFile) {
    container.addMediaGalleryComponents(
      new MediaGalleryBuilder().addItems(
        new MediaGalleryItemBuilder()
          .setURL(`attachment://${pos.pitchFile}`)
          .setDescription(`${pos.shortLabel} Operating Zone & 5-Lane Map`)
      )
    );
  }

  container
    .addSeparatorComponents((sep) =>
      sep.setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    )
    .addTextDisplayComponents(
      new TextDisplayBuilder().setContent(
        `**${phaseTitles[activePhase]}**\n${formattedBullets}`
      )
    )
    .addSeparatorComponents((sep) =>
      sep.setDivider(true).setSpacing(SeparatorSpacingSize.Small)
    );

  // Phase Switching Tabs
  const phaseButtons = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`phase:${pos.code}:in`)
      .setLabel('In Possession')
      .setEmoji('⚽')
      .setStyle(
        activePhase === 'in' ? ButtonStyle.Success : ButtonStyle.Secondary
      ),
    new ButtonBuilder()
      .setCustomId(`phase:${pos.code}:out`)
      .setLabel('Out of Possession')
      .setEmoji('🛡️')
      .setStyle(
        activePhase === 'out' ? ButtonStyle.Primary : ButtonStyle.Secondary
      ),
    new ButtonBuilder()
      .setCustomId(`phase:${pos.code}:planb`)
      .setLabel('Plan B (5-3-2)')
      .setEmoji('🔄')
      .setStyle(
        activePhase === 'planb' ? ButtonStyle.Danger : ButtonStyle.Secondary
      )
  );

  container
    .addActionRowComponents(phaseButtons)
    .addActionRowComponents(
      createPositionDropdown(
        'tactics_switch_pos',
        '🔄 Switch to another 3-5-2 position...'
      )
    );

  return {
    components: [container],
    files
  };
}

client.once(Events.ClientReady, (readyClient) => {
  console.log(`✅ ${readyClient.user.tag} is online for JUNOON FC!`);
  readyClient.user.setActivity('JUNOON FC • 3-5-2 Tactics', {
    type: ActivityType.Watching
  });
});

// Admin Command to Post the Permanent Panel in #match-tactics
client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;
  if (message.content.trim().toLowerCase() === '!deploy-tactics') {
    if (!message.member.permissions.has('Administrator')) return;

    await message.delete().catch(() => {});
    const masterPayload = buildMasterBoardPayload();
    await message.channel.send(masterPayload);
  }
});

// Handle Dropdown Selections & Phase Tab Button Clicks
client.on(Events.InteractionCreate, async (interaction) => {
  try {
    // Main board dropdown -> sends private ephemeral Components V2 tablet
    if (
      interaction.isStringSelectMenu() &&
      interaction.customId === 'tactics_select_pos'
    ) {
      const selectedPos = interaction.values[0];
      const tablet = buildTacticalTabletPayload(selectedPos, 'in');
      await interaction.reply({
        ...tablet,
        flags: MessageFlags.IsComponentsV2 | MessageFlags.Ephemeral
      });
      return;
    }

    // Quick-switch dropdown inside the private tablet -> updates in place
    if (
      interaction.isStringSelectMenu() &&
      interaction.customId === 'tactics_switch_pos'
    ) {
      const selectedPos = interaction.values[0];
      const tablet = buildTacticalTabletPayload(selectedPos, 'in');
      await interaction.update(tablet);
      return;
    }

    // Phase tab buttons -> updates active tab in place without spamming chat
    if (
      interaction.isButton() &&
      interaction.customId.startsWith('phase:')
    ) {
      const [, posKey, phaseKey] = interaction.customId.split(':');
      const tablet = buildTacticalTabletPayload(posKey, phaseKey);
      await interaction.update(tablet);
    }
  } catch (error) {
    console.error('Interaction error:', error);
  }
});

client.login(process.env.DISCORD_TOKEN);

