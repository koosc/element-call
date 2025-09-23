/*
Copyright 2023, 2024 New Vector Ltd.

SPDX-License-Identifier: AGPL-3.0-only OR LicenseRef-Element-Commercial
Please see LICENSE in the repository root for full details.
*/

import {
  DefaultReconnectPolicy,
  type RoomOptions,
  type TrackPublishDefaults,
  VideoPresets,
} from "livekit-client";

import { type ResolvedConfigOptions } from "../config/ConfigOptions";
import { createLiveKitPublishOptions, getVideoEncoding } from "./mediaQualityConfig";

/**
 * Create default LiveKit publish options with configurable media quality
 */
export function createDefaultLiveKitPublishOptions(config: ResolvedConfigOptions): TrackPublishDefaults {
  return createLiveKitPublishOptions(config);
}

/**
 * Create LiveKit room options with configurable media quality
 */
export function createLiveKitOptions(config: ResolvedConfigOptions): RoomOptions {
  const videoConfig = getVideoEncoding(config);
  
  return {
    // automatically manage subscribed video quality
    adaptiveStream: true,

    // optimize publishing bandwidth and CPU for published tracks
    dynacast: true,

    // capture settings
    videoCaptureDefaults: {
      resolution: videoConfig.resolution,
    },

    // publish settings
    publishDefaults: createDefaultLiveKitPublishOptions(config),

    // default LiveKit options that seem to be sane
    stopLocalTrackOnUnpublish: true,
    reconnectPolicy: new DefaultReconnectPolicy(),
    disconnectOnPageLeave: true,
    webAudioMix: false,
  };
}

// Legacy exports for backward compatibility
const defaultLiveKitPublishOptions: TrackPublishDefaults = createLiveKitPublishOptions({
  media_quality: {
    video: {
      resolution: "medium",
      framerate: 30,
    },
    audio: {
      quality: "high",
      stereo: false,
    },
    screenshare: {
      quality: "high",
      framerate: 30,
    },
  },
} as ResolvedConfigOptions);

export const defaultLiveKitOptions: RoomOptions = {
  // automatically manage subscribed video quality
  adaptiveStream: true,

  // optimize publishing bandwidth and CPU for published tracks
  dynacast: true,

  // capture settings
  videoCaptureDefaults: {
    resolution: VideoPresets.h720.resolution,
  },

  // publish settings
  publishDefaults: defaultLiveKitPublishOptions,

  // default LiveKit options that seem to be sane
  stopLocalTrackOnUnpublish: true,
  reconnectPolicy: new DefaultReconnectPolicy(),
  disconnectOnPageLeave: true,
  webAudioMix: false,
};
