var ua = $request.headers["User-Agent"] || $request.headers["user-agent"] || "";
var obj = null;
try { obj = JSON.parse($response.body || "{}"); } catch (e) { obj = null; }
if (obj === null || typeof obj !== "object") { $done({}); } else {

if (/locket/i.test(ua) || obj.entries || obj.state) {
    obj.Attention = "Chúc mừng bạn! Vui lòng không sử dụng chúng dưới mục đích thương mại!";
    obj.entries = obj.entries || {};

    function patchJ(key, fn) {
        try { var o = JSON.parse(obj.entries[key] || "{}"); fn(o); obj.entries[key] = JSON.stringify(o); } catch (e) {}
    }
    function enableGates(list, withOverride) {
        ["feature_gates"].concat(withOverride ? ["feature_gates_override"] : []).forEach(function (key) {
            patchJ(key, function (o) { list.forEach(function (k) { o[k] = "enabled"; }); });
        });
    }
    // Firebase bỏ qua entries nếu state là NO_CHANGE/EMPTY_CONFIG -> ép thành UPDATE
    if (obj.state !== "UPDATE") { obj.state = "UPDATE"; }

    Object.assign(obj.entries, {
        feature_gates: JSON.stringify({
            app_icon_picker: "enabled",
            camera_roll: "enabled",
            camera_theme: "enabled",
            locket_views: "enabled",
            long_captions: "enabled",
            longer_video: "enabled",
            unlimited_friends: "enabled",
            priority_support: "enabled",
            profile_badge: "enabled",
            remove_ads: "enabled",
            video: "enabled",
            custom_widget_frames: "enabled",
            streak_recovery: "enabled"
        }),
        upsell_features: JSON.stringify({
            app_icon_picker: true,
            camera_roll: true,
            camera_theme: true,
            locket_views: true,
            remove_ads: true,
            custom_widget_frames: true
        }),
        paywall_presentation_config: JSON.stringify({
            uid: "paywall_testflight",
            onboarding: false,
            after_sent_moment: false,
            on_foreground: false,
            interval: 2592000,
            profile_banner: true
        }),
        android_subscribe_gold_button_enabled: "false",
        profile_badge_visible: "true",
        lunar_new_year_app_icon_enabled: "true"
    });

    Object.assign(obj.entries, {
        history_ads_mode: "off",
        history_ads_prefetch_count: "0",
        history_ads_prefetch_immediate: "false",
        history_ads_prefetch_reroute: "false",
        history_ads_dynamic_insertion: "false",
        history_ads_refresh_prefetch_on_foreground: "false",
        history_ads_floor_price: "0",
        history_ads_floor_price_att: "0",
        history_ad_log_displayed_on_background: "false",
        history_ads_debug_menu: "false",
        sentry_sample_rate: "0",
        sentry_network_tracing: "false",
        sentry_performance_tracking: "false",
        sentry_trace_sample_rate: "0",
        sentry_profiles_sample_rate: "0"
    });

    Object.assign(obj.entries, {
        camera: JSON.stringify({
            gold_max_duration: 60.0,
            goldMaxDuration: 60.0,
            max_duration: 60.0,
            maxDuration: 60.0,
            ultra_wide: true,
            ultraWide: true,
            volume_button: true,
            volumeButton: true,
            flash_button: true,
            telephoto: true,
            srgb: true,
            lanczos: true,
            quality_mbps: 0.6,
            qualityMbps: 0.6
        }),
        camera_roll: "{\"flashButton\":true,\"flash_button\":true,\"lanczos\":true,\"high_quality\":true,\"highQuality\":true,\"goldMaxDuration\":10,\"gold_max_duration\":10,\"maxDuration\":30,\"max_duration\":30,\"videoMaxDuration\":30,\"video_max_duration\":30,\"trimMaxDuration\":30,\"trim_max_duration\":30,\"maxFileSize\":104857600,\"max_file_size\":104857600,\"maxFileSizeBytes\":104857600,\"max_file_size_bytes\":104857600,\"maxSizeMB\":100,\"max_size_mb\":100,\"videoMaxSizeMB\":100,\"video_max_size_mb\":100,\"videoEnabled\":true,\"video_enabled\":true,\"videoUploadEnabled\":true,\"video_upload_enabled\":true,\"trim\":true,\"allowTrim\":true,\"allow_trim\":true,\"allowVideoTrim\":true,\"allow_video_trim\":true,\"trimEnabled\":true,\"trim_enabled\":true,\"trimVideo\":true,\"trim_video\":true,\"trimVideoEnabled\":true,\"trim_video_enabled\":true,\"trimmingEnabled\":true,\"trimming_enabled\":true,\"videoTrim\":true,\"video_trim\":true,\"videoTrimEnabled\":true,\"video_trim_enabled\":true,\"videoTrimming\":true,\"video_trimming\":true,\"videoTrimmingEnabled\":true,\"video_trimming_enabled\":true,\"videoTrimmer\":true,\"video_trimmer\":true,\"videoTrimmerEnabled\":true,\"video_trimmer_enabled\":true,\"qualityMbps\":0.7,\"quality_mbps\":0.7}",
        live_photos: JSON.stringify({
            capture: true,
            video: true,
            viewing: true,
            catch_up: true,
            widget_looping_mode: "never"
        }),
        camera_filter_config: JSON.stringify({"allows_custom_filters":true,"show_filter_button":true,"sheet_enabled":true,"open_sheet_immediately":true,"sheet_filters":[{"title":{"en":"Goofy"},"filter_ids":["okay_wig","influencer","looks_maxxing","toothless","bye_brows"]},{"title":{"en":"Looks"},"filter_ids":["bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","bye_brows"]},{"title":{"en":"Celebrate"},"filter_ids":["slimed","princess","disco_lights","cash_money","happy_birthday"]},{"title":{"en":"Cute"},"filter_ids":["cutesy","sticker_face","flower_crown","love_bug"]},{"title":{"en":"Costumes"},"filter_ids":["wedding","cowboy_cowgirl","giraffe","clown"]},{"title":{"en":"Holidays"},"filter_ids":["easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"]}],"picker_filters":["okay_wig","influencer","looks_maxxing","toothless","bye_brows","bowling_ball","blonde_bleached","beard","bob_cut","buns","tatted","mohawk","braces","slimed","princess","disco_lights","cash_money","happy_birthday","cutesy","sticker_face","flower_crown","love_bug","wedding","cowboy_cowgirl","giraffe","clown","easter_bunney_cutout","easter_chick_cutout","bearded","leprechaun","lucky_face","sweet_hearts","elf_cutout","santa_cutout","frosty"]}),
        ai_stickers: "true", 
        ai_stickers_enabled: "true",
        ai_filter_upsell: "false",
        stickers_feature_enabled: "true",
        stickers_enabled: "true",
        camera_stickers: "true",
        camera_stickers_enabled: "true",
        camera_sticker_button_enabled: "true",
        camera_filter_storage_bucket: "gs://locket-filters",
        camera_filter_fetch_cache_max_age_seconds: "0",
        camera_roll_preview_enabled: "true",
        camera_roll_video_enabled: "true",
        camera_roll_video_upload_enabled: "true",
        internal_camera_roll_video_upload_enabled: "true",
        longer_camera_roll_videos_enabled: "true",
        video_sound_enabled: "true",
        microphone_enabled: "true",
        camera_microphone_enabled: "true",
        audio_session_deactivation_enabled: "true",
        zoom_enabled: "true",
        upload_main: "false",
        upload_main_image_quality: "0.6",
        upload_main_image_size: "1440",
        upload_thumbnail_image_quality: "0.8",
        upload_thumbnail_image_size: "1020"
    });

    Object.assign(obj.entries, {
        max_friends_count: "999999999",
        friend_limit_mode: "0",
        soft_friend_limit_threshold_count: "999999999",
        show_friend_limit_on_cam: "false",
        signup_max_friends_count: "999999999",
        celebrity_inbox_limit: "999999999",
        celebrity_inbox_enabled: "true",
        celebrity_vip_qr_redemption_enabled: "true",
        friend_limit_geo_override: JSON.stringify({ experiments: {}, area_code_overrides: {} }),
        friends_sheet_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "🌟🫶🌟" }, { threshold: 2000, emoji: "✨💟✨" }, { threshold: 5000, emoji: "⚡️😵‍💫⚡" }, { threshold: 10000, emoji: "✨⚡️😱⚡✨" } ]}),
        friend_locket_count_config: JSON.stringify({ items: [ { threshold: 0, icon_name: "heart" }, { threshold: 1, icon_name: "heart.fill" }, { threshold: 10, emoji: "🤍" }, { threshold: 100, emoji: "💛" }, { threshold: 500, emoji: "❤️‍🔥" }, { threshold: 1000, emoji: "✨💗✨" }, { threshold: 2000, emoji: "✨️⭐️✨" }, { threshold: 5000, emoji: "✨💎✨" }, { threshold: 10000, emoji: "✨🔐💛✨" } ]}),
        new_friends_monitoring_enabled: "true",
        improved_friend_suggestions: "true",
        show_friend_suggestions_by_default: "true",
        emoji_friend_suggestions: "true",
        prompt_contact_permissions_on_search: "true",
        populate_phone_numbers_from_suggest_friends: "true",
        hide_friends_enabled: "true",
        hide_invite_links: "false",
        hide_skip_contacts: "true",
        show_all_contacts: "true",
        show_invite_suggestions: "true",
        signup_allow_skip_add_friends: "true",
        signup_custom_profile_picture: "true",
        user_data_export_enabled: "true",
        username_suggestions_enabled: "true",
    });

    try {
        var streak = JSON.parse(obj.entries.streak_config || "{}");
        streak.minimum_recovery_count = 0;
        streak.minimum_display_count = 0;
        obj.entries.streak_config = JSON.stringify(streak);
    } catch (e) {}

    Object.assign(obj.entries, {
        moment_views_enabled: "true",
        moment_views_v2: "true",
        record_moment_views: "true",
        notify_moment_views: "true",
        get_moment_views_as_cloud_function: "true",
        moment_reactions_v2: "true",
        chat_reactions_enabled: "true",
        conversation_reactions: "true",
        typing_indicators_enabled: "true",
        unsend_message_enabled: "true",
        reply_prototype_enabled: "true",
        messages_integration: "true",
        conversations_enabled: "true",
        fetch_moments_in_conversation: "true",
        hide_chat_button: "false",
        groups_enabled: "true",
        groups_feature_mode: "enabled",
        camera_filter: "true",
        camera_filters_enabled: "true",
        camera_filter_enabled: "true",
        camera_filter_sheet_enabled: "true",
        group_contact_invites_enabled: "true",
        groups_onboarding_accept_invite_preview_enabled: "true",
        chat_hyperlink_enabled_mode: "always_enabled",
        send_to_self_only_mode: "always_enabled",
        conversation_drafts_enabled: "true",
        calendar_delete_moment_enabled: "true",
        rollcall_comment_actions: "true",
        rollcall_prompt_export_after_share: "true",
        rollcall_confirm_skip_tagging: "true",
        rollcall_tap_to_tag_enabled: "true",

        debug_section_in_profile_menu: "true",
        private_mode: "true",
        private_mode_enabled: "true",
        enable_private_mode: "true",
        is_private_mode_enabled: "true",
        viewer_mode: "true",
        viewer_mode_enabled: "true",
        enable_viewer_mode: "true",
        close_friends: "true",
        close_friends_enabled: "true",
        enable_close_friends: "true",
        parent_center: "true",
        poll_caption: "true",
        poll_caption_enabled: "true",
        review_caption_enabled: "true",
        breaking_news_caption_enabled: "true",
        weather_caption_enabled: "true",
        join_community_enabled: "true",
        community_requirements: JSON.stringify({ photos_sent: 0, friends_added: 0 }),
        profile_friends_button: JSON.stringify({ enabled: true }),
        capture_classification_config: JSON.stringify({ detection: true, debug_caption: false, expanded_sheet_legacy_support: true, display_reaction_suggestions: true }),
        rollcall_comment_replies: "true",
        rollcall_live_activity_enabled: "true",
        rollcall_history_dedup_enabled: "true",
        rollcall_banner_treatment: "image_stack",
        rollcall_invite_link_preview_style: "spread",
        rollcall_share_templates: JSON.stringify({ templates: ["bold","pop_off","stacking","full_screen","shadow_box","collage","pop_collage"], random_order: true }),
        rollcall_tag_friend_sheet_config: JSON.stringify({ enabled: true, suggestion_mode: "none" }),
        rollcall_live_activity_config: JSON.stringify({ empty_previews_by_default: true }),
        rollcall_banner_config: JSON.stringify({ display_mode: "active", start_at: "2020-01-01T00:00:00Z", end_at: "2099-12-31T23:59:59Z", recurring_schedule: null }),
        rollcall_badge_refresh_config: JSON.stringify({ ttl: { sunday: 0, monday: 7200, tuesday: 7200, wednesday: 7200, thursday: 7200, friday: 7200, saturday: 7200 }, disabled_days: [] }),
    });

    Object.assign(obj.entries, {
        "allow_30s_video_upload": "true",
        "allow_longer_video_upload": "true",
        "allow_video_upload": "true",
        "allow_video_upload_30s": "true",
        "assetPickerMaxDuration": "30",
        "assetPickerMaxDurationSeconds": "30",
        "asset_picker_max_duration": "30",
        "asset_picker_max_duration_seconds": "30",
        "cameraMaxDuration": "60",
        "cameraRollDuration": "30",
        "cameraRollDurationSeconds": "30",
        "cameraRollGoldMaxDuration": "30",
        "cameraRollGoldMaxDurationSeconds": "30",
        "cameraRollMaxDuration": "30",
        "cameraRollMaxDurationSec": "30",
        "cameraRollMaxDurationSeconds": "30",
        "cameraRollMaxVideoDuration": "30",
        "cameraRollMaxVideoDurationSeconds": "30",
        "cameraRollMaxVideoSeconds": "30",
        "cameraRollTrimDuration": "30",
        "cameraRollTrimDurationSeconds": "30",
        "cameraRollTrimMaxDuration": "30",
        "cameraRollTrimMaxDurationSeconds": "30",
        "cameraRollUploadDuration": "30",
        "cameraRollUploadDurationSeconds": "30",
        "cameraRollUploadMaxDuration": "30",
        "cameraRollUploadMaxDurationSeconds": "30",
        "cameraRollVideoDuration": "30",
        "cameraRollVideoDurationSeconds": "30",
        "cameraRollVideoLength": "30",
        "cameraRollVideoLengthSeconds": "30",
        "cameraRollVideoMaxDuration": "30",
        "cameraRollVideoMaxDurationSeconds": "30",
        "cameraRollVideoMaxLength": "30",
        "cameraRollVideoMaxLengthSeconds": "30",
        "cameraRollVideoMaxSeconds": "30",
        "cameraRollVideoSeconds": "30",
        "cameraRollVideoTrimDuration": "30",
        "cameraRollVideoTrimDurationSeconds": "30",
        "cameraRollVideoTrimMaxDuration": "30",
        "cameraRollVideoTrimMaxDurationSeconds": "30",
        "cameraRollVideoUploadMaxDuration": "30",
        "cameraRollVideoUploadMaxDurationSeconds": "30",
        "cameraRollVideoUploadMaxSeconds": "30",
        "cameraVideoQuality": "medium",
        "camera_max_duration": "60",
        "camera_roll_30s": "true",
        "camera_roll_30s_enabled": "true",
        "camera_roll_compress_video": "true",
        "camera_roll_compress_video_before_upload": "true",
        "camera_roll_compression": "true",
        "camera_roll_config": "{\"enabled\":true,\"video_enabled\":true,\"max_duration\":30,\"maxDuration\":30,\"gold_max_duration\":30,\"goldMaxDuration\":30,\"video_duration\":30,\"videoDuration\":30,\"max_video_duration\":30,\"maxVideoDuration\":30,\"upload_max_duration\":30,\"video_trimmer_max_duration\":30,\"trim_max_duration\":30,\"video_bitrate\":1400000,\"compress\":true,\"compress_video\":true,\"compress_video_before_upload\":true,\"transcode\":true,\"transcode_video\":true,\"max_size_mb\":100,\"max_video_size_mb\":100,\"max_video_bytes\":104857600,\"max_upload_size_bytes\":104857600,\"max_upload_size_mb\":100,\"longer_video_duration_seconds\":30,\"longer_video_max_duration\":30,\"longer_video_max_duration_seconds\":30}",
        "camera_roll_duration": "30",
        "camera_roll_duration_sec": "30",
        "camera_roll_duration_seconds": "30",
        "camera_roll_enabled": "true",
        "camera_roll_gold_max_duration": "30",
        "camera_roll_gold_max_duration_seconds": "30",
        "camera_roll_limit_seconds": "30",
        "camera_roll_longer_video_enabled": "true",
        "camera_roll_longer_video_trim_enabled": "true",
        "camera_roll_max_duration": "30",
        "camera_roll_max_duration_sec": "30",
        "camera_roll_max_duration_seconds": "30",
        "camera_roll_max_seconds": "30",
        "camera_roll_max_size_bytes": "104857600",
        "camera_roll_max_size_mb": "100",
        "camera_roll_max_video_duration": "30",
        "camera_roll_max_video_duration_seconds": "30",
        "camera_roll_max_video_seconds": "30",
        "camera_roll_max_video_size_bytes": "104857600",
        "camera_roll_max_video_size_mb": "100",
        "camera_roll_quality_mbps": "0.7",
        "camera_roll_seconds": "30",
        "camera_roll_transcode_video": "true",
        "camera_roll_trim": "true",
        "camera_roll_trim_duration": "30",
        "camera_roll_trim_duration_seconds": "30",
        "camera_roll_trim_enabled": "true",
        "camera_roll_trim_max_duration": "30",
        "camera_roll_trim_max_duration_seconds": "30",
        "camera_roll_trim_max_seconds": "30",
        "camera_roll_trimming_enabled": "true",
        "camera_roll_upload_duration": "30",
        "camera_roll_upload_duration_seconds": "30",
        "camera_roll_upload_max_duration": "30",
        "camera_roll_upload_max_duration_sec": "30",
        "camera_roll_upload_max_duration_seconds": "30",
        "camera_roll_upload_max_seconds": "30",
        "camera_roll_video": "true",
        "camera_roll_video_30s": "true",
        "camera_roll_video_30s_enabled": "true",
        "camera_roll_video_bitrate": "1400000",
        "camera_roll_video_compression": "true",
        "camera_roll_video_config": "{\"enabled\":true,\"video_enabled\":true,\"max_duration\":30,\"maxDuration\":30,\"gold_max_duration\":30,\"goldMaxDuration\":30,\"video_duration\":30,\"videoDuration\":30,\"max_video_duration\":30,\"maxVideoDuration\":30,\"upload_max_duration\":30,\"video_trimmer_max_duration\":30,\"trim_max_duration\":30,\"video_bitrate\":1400000,\"compress\":true,\"compress_video\":true,\"compress_video_before_upload\":true,\"transcode\":true,\"transcode_video\":true,\"max_size_mb\":100,\"max_video_size_mb\":100,\"max_video_bytes\":104857600,\"max_upload_size_bytes\":104857600,\"max_upload_size_mb\":100,\"longer_video_duration_seconds\":30,\"longer_video_max_duration\":30,\"longer_video_max_duration_seconds\":30}",
        "camera_roll_video_duration": "30",
        "camera_roll_video_duration_sec": "30",
        "camera_roll_video_duration_seconds": "30",
        "camera_roll_video_editor_enabled": "true",
        "camera_roll_video_length": "30",
        "camera_roll_video_length_seconds": "30",
        "camera_roll_video_limit": "30",
        "camera_roll_video_limit_seconds": "30",
        "camera_roll_video_max_duration": "30",
        "camera_roll_video_max_duration_sec": "30",
        "camera_roll_video_max_duration_seconds": "30",
        "camera_roll_video_max_length": "30",
        "camera_roll_video_max_length_seconds": "30",
        "camera_roll_video_max_seconds": "30",
        "camera_roll_video_seconds": "30",
        "camera_roll_video_trim": "true",
        "camera_roll_video_trim_duration": "30",
        "camera_roll_video_trim_duration_seconds": "30",
        "camera_roll_video_trim_enabled": "true",
        "camera_roll_video_trim_max_duration": "30",
        "camera_roll_video_trim_max_duration_seconds": "30",
        "camera_roll_video_trim_max_seconds": "30",
        "camera_roll_video_trimmer_enabled": "true",
        "camera_roll_video_upload_duration": "30",
        "camera_roll_video_upload_duration_seconds": "30",
        "camera_roll_video_upload_limit_seconds": "30",
        "camera_roll_video_upload_max_duration": "30",
        "camera_roll_video_upload_max_duration_sec": "30",
        "camera_roll_video_upload_max_duration_seconds": "30",
        "camera_roll_video_upload_max_seconds": "30",
        "camera_video_quality": "medium",
        "can_record_15s_video": "true",
        "can_record_30s_video": "true",
        "can_record_longer_video": "true",
        "can_record_video": "true",
        "can_upload_30s_video": "true",
        "can_upload_longer_video": "true",
        "can_upload_video": "true",
        "compressVideo": "true",
        "compressVideoBeforeUpload": "true",
        "compressVideos": "true",
        "compress_video": "true",
        "compress_video_before_upload": "true",
        "compress_videos": "true",
        "enableVideoCompression": "true",
        "enable_15s_video": "true",
        "enable_30s_video": "true",
        "enable_longer_video": "true",
        "enable_video_compression": "true",
        "enable_video_recording": "true",
        "enable_video_trim": "true",
        "enable_video_trimmer": "true",
        "enable_video_upload": "true",
        "extendedVideoDuration": "60",
        "extendedVideoSeconds": "60",
        "extended_video_duration": "60",
        "extended_video_enabled": "true",
        "extended_video_seconds": "60",
        "extended_video_upload_enabled": "true",
        "galleryMaxDuration": "30",
        "galleryMaxDurationSeconds": "30",
        "galleryMaxSeconds": "30",
        "galleryVideoDuration": "30",
        "galleryVideoMaxDuration": "30",
        "galleryVideoMaxDurationSeconds": "30",
        "galleryVideoMaxSeconds": "30",
        "gallery_max_duration": "30",
        "gallery_max_duration_seconds": "30",
        "gallery_max_seconds": "30",
        "gallery_video_duration": "30",
        "gallery_video_duration_seconds": "30",
        "gallery_video_max_duration": "30",
        "gallery_video_max_duration_seconds": "30",
        "gallery_video_max_seconds": "30",
        "goldMaxDuration": "60",
        "gold_max_duration": "60",
        "internal_camera_roll_video_trim_enabled": "true",
        "internal_camera_roll_video_trimming_enabled": "true",
        "internal_video_trim_enabled": "true",
        "internal_video_trimming_enabled": "true",
        "is_longer_video_enabled": "true",
        "libraryVideoDuration": "30",
        "libraryVideoMaxDuration": "30",
        "libraryVideoMaxDurationSeconds": "30",
        "libraryVideoMaxSeconds": "30",
        "library_video_duration": "30",
        "library_video_duration_seconds": "30",
        "library_video_max_duration": "30",
        "library_video_max_duration_seconds": "30",
        "library_video_max_seconds": "30",
        "longerVideo": "true",
        "longerVideoDuration": "60",
        "longerVideoDurationSeconds": "60",
        "longerVideoMaxDuration": "60",
        "longerVideoMaxDurationSeconds": "60",
        "longerVideoUploadDuration": "30",
        "longerVideoUploadDurationSeconds": "30",
        "longerVideoUploadMaxDuration": "30",
        "longerVideoUploadMaxDurationSeconds": "30",
        "longerVideoUploadMaxSeconds": "30",
        "longer_video": "true",
        "longer_video_30s": "30",
        "longer_video_duration": "60",
        "longer_video_duration_seconds": "60",
        "longer_video_enabled": "true",
        "longer_video_max_duration": "60",
        "longer_video_max_duration_seconds": "60",
        "longer_video_trim_enabled": "true",
        "longer_video_upload_duration": "30",
        "longer_video_upload_duration_seconds": "30",
        "longer_video_upload_enabled": "true",
        "longer_video_upload_max_duration": "30",
        "longer_video_upload_max_duration_seconds": "30",
        "longer_video_upload_max_seconds": "30",
        "longer_videos": "30",
        "longer_videos_enabled": "true",
        "maxDuration": "60",
        "maxRecordingDuration": "60",
        "maxTrimDuration": "30",
        "maxTrimDurationSeconds": "30",
        "maxTrimSeconds": "30",
        "maxVideoBitrate": "1500000",
        "maxVideoBytes": "104857600",
        "maxVideoFileSize": "104857600",
        "maxVideoSizeMb": "100",
        "maxVideoUploadDuration": "30",
        "maxVideoUploadDurationSeconds": "30",
        "maxVideoUploadLength": "30",
        "maxVideoUploadLengthSeconds": "30",
        "max_duration": "60",
        "max_recording_duration": "60",
        "max_trim_duration": "30",
        "max_trim_duration_seconds": "30",
        "max_trim_seconds": "30",
        "max_video_bitrate": "1500000",
        "max_video_bytes": "104857600",
        "max_video_duration": "60",
        "max_video_file_size": "104857600",
        "max_video_length": "60",
        "max_video_seconds": "60",
        "max_video_size_mb": "100",
        "max_video_upload_duration": "30",
        "max_video_upload_duration_seconds": "30",
        "max_video_upload_length": "30",
        "max_video_upload_length_seconds": "30",
        "max_video_upload_seconds": "30",
        "mediaPickerMaxDuration": "30",
        "mediaPickerMaxDurationSeconds": "30",
        "mediaPickerMaxSeconds": "30",
        "media_picker_duration": "30",
        "media_picker_duration_seconds": "30",
        "media_picker_max_duration": "30",
        "media_picker_max_duration_seconds": "30",
        "media_picker_max_seconds": "30",
        "optimizeVideoForNetwork": "true",
        "optimize_video_for_network": "true",
        "photoLibraryMaxDuration": "30",
        "photoLibraryMaxDurationSeconds": "30",
        "photoLibraryVideoMaxDuration": "30",
        "photoLibraryVideoMaxDurationSeconds": "30",
        "photoLibraryVideoMaxSeconds": "30",
        "photo_library_max_duration": "30",
        "photo_library_max_duration_seconds": "30",
        "photo_library_max_seconds": "30",
        "photo_library_video_duration": "30",
        "photo_library_video_duration_seconds": "30",
        "photo_library_video_max_duration": "30",
        "photo_library_video_max_duration_seconds": "30",
        "photo_library_video_max_seconds": "30",
        "pickerVideoMaxDuration": "30",
        "pickerVideoMaxDurationSeconds": "30",
        "pickerVideoMaxSeconds": "30",
        "picker_video_duration": "30",
        "picker_video_duration_seconds": "30",
        "picker_video_max_duration": "30",
        "picker_video_max_duration_seconds": "30",
        "picker_video_max_seconds": "30",
        "record_video_enabled": "true",
        "recordingDuration": "60",
        "recording_duration": "60",
        "shouldCompressVideo": "true",
        "should_compress_video": "true",
        "targetVideoBitrate": "1400000",
        "target_video_bitrate": "1400000",
        "transcodeVideo": "true",
        "transcode_video": "true",
        "trimDuration": "30",
        "trimMaxDuration": "30",
        "trimMaxDurationSeconds": "30",
        "trimMaxSeconds": "30",
        "trim_duration": "30",
        "trim_duration_seconds": "30",
        "trim_max_duration": "30",
        "trim_max_duration_sec": "30",
        "trim_max_duration_seconds": "30",
        "trim_max_seconds": "30",
        "trim_video": "true",
        "trim_video_enabled": "true",
        "trimming_enabled": "true",
        "uploadVideoDuration": "30",
        "uploadVideoDurationSeconds": "30",
        "uploadVideoLength": "30",
        "uploadVideoLengthSeconds": "30",
        "uploadVideoMaxDuration": "30",
        "uploadVideoMaxDurationSeconds": "30",
        "uploadVideoMaxLength": "30",
        "uploadVideoMaxLengthSeconds": "30",
        "uploadVideoMaxSeconds": "30",
        "uploadVideoSeconds": "30",
        "upload_video_duration": "30",
        "upload_video_duration_sec": "30",
        "upload_video_duration_seconds": "30",
        "upload_video_length": "30",
        "upload_video_length_seconds": "30",
        "upload_video_max_duration": "30",
        "upload_video_max_duration_sec": "30",
        "upload_video_max_duration_seconds": "30",
        "upload_video_max_length": "30",
        "upload_video_max_length_seconds": "30",
        "upload_video_max_seconds": "30",
        "upload_video_seconds": "30",
        "videoAssetMaxDuration": "30",
        "videoAssetMaxDurationSeconds": "30",
        "videoBitrate": "1400000",
        "videoCompression": "true",
        "videoCompressionEnabled": "true",
        "videoCompressionQuality": "0.65",
        "videoDimension": "720",
        "videoExportPreset": "medium",
        "videoFps": "24",
        "videoHeight": "720",
        "videoPickerMaxDuration": "30",
        "videoPickerMaxDurationSeconds": "30",
        "videoPickerMaxSeconds": "30",
        "videoPreset": "medium_quality",
        "videoQuality": "medium",
        "videoRecordingDuration": "60",
        "videoResolution": "720",
        "videoTargetBitrate": "1400000",
        "videoTrimMaxDuration": "30",
        "videoTrimMaxDurationSeconds": "30",
        "videoTrimMaxSeconds": "30",
        "videoTrimmerDuration": "30",
        "videoTrimmerMaxDuration": "30",
        "videoTrimmerMaxDurationSeconds": "30",
        "videoTrimmerMaxSeconds": "30",
        "videoUploadDuration": "30",
        "videoUploadDurationSeconds": "30",
        "videoUploadLength": "30",
        "videoUploadLengthSeconds": "30",
        "videoUploadMaxDuration": "30",
        "videoUploadMaxDurationSeconds": "30",
        "videoUploadMaxLength": "30",
        "videoUploadMaxLengthSeconds": "30",
        "videoUploadMaxSeconds": "30",
        "videoWidth": "720",
        "video_15s_enabled": "true",
        "video_30s": "true",
        "video_30s_enabled": "true",
        "video_30s_upload_enabled": "true",
        "video_asset_max_duration": "30",
        "video_asset_max_duration_seconds": "30",
        "video_audio_enabled": "true",
        "video_bitrate": "1400000",
        "video_compression": "true",
        "video_compression_enabled": "true",
        "video_compression_quality": "0.65",
        "video_dimension": "720",
        "video_duration": "60",
        "video_duration_seconds": "60",
        "video_editor_enabled": "true",
        "video_enabled": "true",
        "video_export_preset": "medium",
        "video_fps": "24",
        "video_height": "720",
        "video_length": "60",
        "video_length_seconds": "60",
        "video_max_duration": "60",
        "video_max_duration_sec": "60",
        "video_max_file_size": "104857600",
        "video_max_resolution": "720p",
        "video_max_size_mb": "100",
        "video_picker_duration": "30",
        "video_picker_duration_seconds": "30",
        "video_picker_max_duration": "30",
        "video_picker_max_duration_seconds": "30",
        "video_picker_max_seconds": "30",
        "video_preset": "medium_quality",
        "video_quality": "medium",
        "video_quality_mbps": "0.7",
        "video_recording_duration": "60",
        "video_recording_enabled": "true",
        "video_resolution": "720",
        "video_sound": "true",
        "video_target_bitrate": "1400000",
        "video_transcode_enabled": "true",
        "video_trim": "true",
        "video_trim_duration": "30",
        "video_trim_duration_seconds": "30",
        "video_trim_enabled": "true",
        "video_trim_max_duration": "30",
        "video_trim_max_duration_seconds": "30",
        "video_trim_max_seconds": "30",
        "video_trimmer_duration": "30",
        "video_trimmer_duration_seconds": "30",
        "video_trimmer_enabled": "true",
        "video_trimmer_max_duration": "30",
        "video_trimmer_max_duration_seconds": "30",
        "video_trimmer_max_seconds": "30",
        "video_trimming": "true",
        "video_trimming_enabled": "true",
        "video_upload": "true",
        "video_upload_30s": "true",
        "video_upload_30s_enabled": "true",
        "video_upload_compress_video": "true",
        "video_upload_compress_video_before_upload": "true",
        "video_upload_config": "{\"enabled\":true,\"video_enabled\":true,\"max_duration\":30,\"maxDuration\":30,\"gold_max_duration\":30,\"goldMaxDuration\":30,\"video_duration\":30,\"videoDuration\":30,\"max_video_duration\":30,\"maxVideoDuration\":30,\"upload_max_duration\":30,\"video_trimmer_max_duration\":30,\"trim_max_duration\":30,\"video_bitrate\":1400000,\"compress\":true,\"compress_video\":true,\"compress_video_before_upload\":true,\"transcode\":true,\"transcode_video\":true,\"max_size_mb\":6,\"max_video_size_mb\":6,\"max_video_bytes\":104857600,\"max_upload_size_bytes\":104857600,\"max_upload_size_mb\":6,\"longer_video_duration_seconds\":30,\"longer_video_max_duration\":30,\"longer_video_max_duration_seconds\":30}",
        "video_upload_duration": "30",
        "video_upload_duration_sec": "30",
        "video_upload_duration_seconds": "30",
        "video_upload_enabled": "true",
        "video_upload_length": "30",
        "video_upload_length_seconds": "30",
        "video_upload_limit": "30",
        "video_upload_limit_seconds": "30",
        "video_upload_max_bytes": "104857600",
        "video_upload_max_duration": "30",
        "video_upload_max_duration_sec": "30",
        "video_upload_max_duration_seconds": "30",
        "video_upload_max_length": "30",
        "video_upload_max_length_seconds": "30",
        "video_upload_max_seconds": "30",
        "video_upload_max_size_bytes": "104857600",
        "video_upload_max_size_mb": "100",
        "video_upload_seconds": "30",
        "video_upload_transcode": "true",
        "video_width": "720"
    });

    // ===== Liquid Glass (giao diện iOS 26) =====
    Object.assign(obj.entries, {
        liquid_glass_navigation_enabled: "false",
        liquid_glass_navigation_minimum_ios_major_version: "99",
        profile_menu_liquid_glass_enabled: "false",
        liquidGlassNavigationEnabled: "false",
        profileMenuLiquidGlassEnabled: "false"
    });

    // ===== Bổ sung khoá theo remote_config của bot server (rollcall, bộ lọc, Gold) =====
    Object.assign(obj.entries, {
        rollcall_live_activity_background_retry_enabled: "true",
        rollcall_preupload_enabled: "true",
        rollcall_profile_invite_tap_enabled: "true",
        rollcall_prominent_skip_enabled: "true",
        rollcall_tag_friend_mode: "auto",
        showFilterButton: "true",
        allowsCustomFilters: "true",
        holiday_filters_enabled: "true",
        ai_filters_enabled: "true",
        free_filters_enabled: "true",
        all_filters_free: "true",
        unlocked_filters: "true",
        can_use_filters: "true",
        can_apply_filters: "true",
        camera_filter_unlocked: "true",
        camera_filters_unlocked: "true",
        camera_filter_requires_gold: "false",
        camera_filters_requires_gold: "false",
        filter_requires_gold: "false",
        filters_require_gold: "false",
        filtered_image_requires_gold: "false",
        filter_selection_enabled: "true",
        camera_filter_sheet_selection_enabled: "true",
        sheet_filters_selectable: "true",
        is_gold: "true",
        has_gold: "true"
    });

    Object.assign(obj.entries, {
        widget_frame_event_max_images: "5",
        android_widget_frame_event_enabled: "true",
        widget_badge_enabled: "true",
        widget_badge_v2: "true",
        widget_auth_fix: "true",
        widget_auth_fix_2: "true",
        widget_sync_token_reload_mode: "clearTokenNever",
        // Khung Giáng Sinh (server: christmas_2027), chạy từ hôm nay 22/12/2026
        widget_frame_event: JSON.stringify({
            uid: "christmas_2027",
            url: "https://public.locketcamera.com/locket-public/widget_frames/christmas_2027/christmas_2027.png",
            use_local_time_zone: true,
            placement: "below",
            start_at: "2026-12-22T00:00:00",
            end_at: "2026-12-25T23:59:00",
            custom_widget_frames: []
        }),
        // Shin-chan tạm tắt (bỏ comment để dùng lại, đổi uid/end_at nếu cần):
        // { uid: "midautumn_2026", url: "https://i.ibb.co/1Yt1Dzzy/Shin-chan-1.png", use_local_time_zone: true, placement: "below", start_at: "2020-01-01T00:00:00", end_at: "2099-12-31T23:59:59" }
        live_activity_push_to_start_token_force_update: "true",
        live_activity_push_to_start_token_logging: "true",
        live_activity_push_to_start_token_manual_refresh: "true",
        live_activity_fires_initially_enabled: "true",
        status_lock_screen_widget: "true",
        extension_logging_enabled: "true",
        live_activity_onboarding: "true",
        live_activity_onboarding_variant: "friending",
        register_live_activity_push_to_start_token: "true",
        live_activity_remove_stale_start_token: "true",
        notification_preferences_live_activities: "true",
        notification_preferences: "true",
        notification_reply_body_visible: "true",
        prompt_notification_permissions_after_friending: "true",
calendar_emoji_suggestions_enabled: "true",
calendar_metrics_banner_enabled: "true",
time_travel_sampled_history_enabled: "true",

journal_holidays: JSON.stringify([
    {
        name: "Christmas",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/christmas_indicator%403x.png",
        date_appearing: { day: 25, month: 12 }
    },
    {
        name: "Fourth of July",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/fourth_of_july_indicator%403x.png",
        date_appearing: { day: 4, month: 7 }
    },
    {
        name: "Halloween",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png",
        date_appearing: { day: 31, month: 10 }
    },
    {
        name: "St. Patrick's Day",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/st_patricks_indicator%403x.png",
        date_appearing: { day: 17, month: 3 }
    },
    {
        name: "Valentine's Day",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/valentines_indicator%403x.png",
        date_appearing: { day: 14, month: 2 }
    },
    {
        name: "Thanksgiving 2024",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png",
        date_appearing: { day: 28, month: 11, year: 2024 }
    },
    {
        name: "Thanksgiving 2023",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png",
        date_appearing: { day: 23, month: 11, year: 2023 }
    },
    {
        name: "Thanksgiving 2022",
        icon_url: "https://public.locketcamera.com/locket-public/journal_calendar_assets/holiday_indicators/thanksgiving_indicator%403x.png",
        date_appearing: { day: 24, month: 11, year: 2022 }
    }
]),

widget_rewind_monthly_schedule: JSON.stringify({
    opens_hours_before_month_turn: 24,
    closes_hours_after_month_turn: 24,
    time_zone: "current",
    event_id_template: "rewind_monthly_#month#_#year#",
    prefetch_moments: false,
    playback_config: {
        countdown: true
    }
}),

memory_notifications_config: obj.entries.memory_notifications_config == null ? "null" : obj.entries.memory_notifications_config,
        activity_bar_enabled: "true",
        journal_activity_bar_enabled: "true",
        journal_settings: JSON.stringify({
            debug_menu_enabled: true,
            focus_animation: false,
            compact_header: true,
            friends_button: false,
            reverse_scroll_direction: false,
            streak_visualization: true,
            streak_visualization_style: "gradient",
            streak_header_minimum_count: 0,
            streak_visualization_minimum_count: 2,
            overlay_indicators: { location: false, music: true, static_content: true, weather: true }
        }),
        qr_code_config: JSON.stringify({ profile_enabled: true, scanning_enabled: true }),
        custom_profile_pics: "true",
        profile_menu_v2_enabled: "true"
    });

    Object.assign(obj.entries, {
        cdn_domain_replacements: JSON.stringify({ "firebasestorage.googleapis.com": "cdn.locketcamera.com" }),
        cdn_domain_replacements_video: "true",
        storage_bucket: "gs://locket-img",
        storage_bucket_video: "gs://locket-video",
        image_cache_max_age_sec: "157680000",
        image_cache_max_size: "400000000",
        history_cache_age_days: "1000",
        user_cache_max_age_sec: "691200",
        friends_cache_max_age_sec: "2592000",
        image_fetch_cache: "true",
        image_cache_use_shared: "true",
        use_doc_dir_for_image_cache: "true",
        efficient_history_cache_invalidation: "true",
        timestamp_based_history_fetches: "true",
        get_latest_moment_v2: "true",
        fetch_users_from_cloud_function: "true",
        refresh_interval: "60",
        firestore_refresh_v2: "true",
        firestore_refresh_v3: "true",
        keychain_access_retries: "true",
        blocked_users_cached_sync_enabled: "true",
        beta_features_enabled: "true",
        join_testflight_enabled: "true",
        safety_center: "true",
        help_center: "true",
        support_v2: "true",
        privacy_choices_setting: "true",
        request_att_permission: "true",
        invite_link_preview_variant: "4",
        use_thumbnails_for_sharing: "true",
        use_thumbnails_in_timeline: "true",
        persist_onboarding_step: "true",
        onboarding_contact_permission_step: "true",
    });

    Object.assign(obj.entries, {
        overlay_navigator_enabled: "true",
        overlays_v2_config: JSON.stringify({ suggestions_enabled: true }),
        captions_enabled: "true",
        music_caption_enabled: "true",
        music_caption_song_preview_enabled: "true",
        link_caption_enabled: "true",
        link_caption_link_enabled: "true",
        links_enabled: "true",
        link_enabled_mode: "enabled",
        overlays_send_enabled: "true",
        overlays_config: JSON.stringify({ legacy_captions_enabled: true, send_enabled: true, view_enabled: true }),
        overlay_dynamic_captions: JSON.stringify([
            "standard", "link", "poll", "color_palette", "review", "music", "music_recognition", "location",
            "weather", "time", "streak", "star_sign", "party_time", "locket_count",
            "good_morning", "goodnight", "ootd", "miss_you", "custom", "halloween_2026"
        ]),
        overlay_items: JSON.stringify([
            
            {
                section: "General",
                items: [
                    { overlay_id: "caption:standard", source: "local", caption: { type: "standard" } },
                    { overlay_id: "caption:link", source: "local", caption: { type: "link" } },
                    { overlay_id: "caption:review", source: "local", caption: { type: "review" } },
                    { overlay_id: "caption:poll", source: "local", caption: { type: "poll" } },
                    { overlay_id: "caption:music", source: "local", caption: { type: "music" } },
                    { overlay_id: "caption:music_recognition", source: "local", caption: { type: "music_recognition" } },
                    { overlay_id: "caption:location", source: "local", caption: { type: "location" } },
                    { overlay_id: "caption:weather", source: "local", caption: { type: "weather" } },
                    { overlay_id: "caption:time", source: "local", caption: { type: "time" } },
                    { overlay_id: "caption:streak", source: "local", caption: { type: "streak" } },
                    { overlay_id: "caption:star_sign", source: "local", caption: { type: "star_sign" } },
                    { overlay_id: "caption:color_palette", source: "local", caption: { type: "color_palette" } },
                    { overlay_id: "caption:quote", source: "local", caption: { type: "quote" } },
                    { overlay_id: "caption:breaking_news", source: "local", caption: { type: "breaking_news" } },
                    { overlay_id: "caption:locket_count", source: "local", caption: { type: "locket_count" } },
                ]
            },
            {
                section: "Decorative",
                items: [
                    { overlay_id: "caption:toi_nho_em", source: "remote", caption: { background: { colors: ["#FFFFFF", "#6D9EEB"] }, max_lines: 1, text: "보고 싶어 🥺", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:party_time", source: "remote", caption: { background: { colors: ["#5EFFF5", "#FCFF57"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "Quẩy thôi!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:good_morning", source: "remote", daily_start_hour: 5, daily_end_hour: 10, caption: { background: { colors: ["#EF7402", "#EABF0F"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Good morning", text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:goodnight", source: "remote", daily_start_hour: 19.5, daily_end_hour: 24, caption: { background: { colors: ["#370C6F", "#575CD4"] }, icon: { data: "🌙", type: "emoji" }, max_lines: 1, text: "Goodnight", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:miss_you", source: "remote", caption: { background: { colors: ["#EC0C00", "#FF493F"] }, icon: { data: "🥰", type: "emoji" }, max_lines: 1, text: "Nhớ quá trờiii", text_color: "#FFFFFFDB", type: "static_content" } },
                    { overlay_id: "caption:ootd", source: "remote", caption: { background: { colors: ["#FFFFFF", "#DBDBDB"] }, icon: { data: "🕶", type: "emoji" }, max_lines: 1, text: "OOTD", text_color: "#101010E6", type: "static_content" } },
                    { overlay_id: "caption:winter_2026", source: "remote", caption: { background: { colors: ["#E8F9FF", "#ADE5F2", "#76CBDD"] }, icon: { type: "sf_symbol", data: "snowflake", color: "#69B9DA" }, max_lines: 1, text: "Xin chào Mùa Đông", localized_text: { en: "Hello Winter", vi: "Xin chào Mùa Đông", vn: "Xin chào Mùa Đông" }, text_color: "#164E63", type: "static_content", effect: "snow", suggested_reactions: ["❄️", "☃️", "🥶", "🤍"] } },
                    { overlay_id: "caption:halloween_2026", source: "remote", caption: { background: { colors: ["#150804", "#C8540D"] }, icon: { type: "image", data: "https://storage.googleapis.com/locket-public/journal_calendar_assets/holiday_indicators/halloween_indicator%403x.png", source: "url" }, max_lines: 1, text: "Halloween", localized_text: { en: "Halloween", vn: "Halloween" }, text_color: "#FFB182", type: "static_content" } },
                    { overlay_id: "caption:autumn_2026", source: "remote", caption: { background: { colors: ["#FFE0A0", "#F6A53A"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "Xin chào Mùa Thu", localized_text: { en: "Xin chào Mùa Thu", vn: "Xin chào Mùa Thu" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_eve_2026", source: "remote", caption: { background: { colors: ["#2FA85F", "#176B3A"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:christmas_day_2026", source: "remote", caption: { background: { colors: ["#E53935", "#A81818"] }, icon: { data: "🎄", type: "emoji" }, max_lines: 1, text: "Giáng sinh an lành", localized_text: { en: "Giáng sinh an lành", vn: "Giáng sinh an lành" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_eve_2026", source: "remote", caption: { background: { colors: ["#FFC64B", "#FFEDBF"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#643F00", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027", source: "remote", caption: { background: { colors: ["#3B00EC", "#823FFF"] }, icon: { data: "💫", type: "emoji" }, max_lines: 1, text: "Xin chào 2027!", localized_text: { en: "Xin chào 2027!", vn: "Xin chào 2027!" }, text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:new_years_day_2027_alternate", source: "remote", caption: { background: { colors: ["#FF0062", "#FF783F"] }, max_lines: 1, text: "2027", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:no_memory", source: "remote", caption: { background: { image: { type: "image", data: "https://public.locketcamera.com/locket-public/overlays/forgotten_island/forgotten_island_bg.png", source: "url" }, colors: ["#1A1A2E", "#16213E"] }, max_lines: 1, text: "NO MEMORY LEFT BEHIND", text_color: "#FFFFFFE6", type: "static_content" } },
                ]
            },
            {
                section: "❄️ Hiệu Ứng Tuyết Rơi",
                items: [
                    {"overlay_id": "caption:x7c2a9f1", "source": "remote", "caption": {"type": "static_content", "text": "Lạnh vcl cần người ôm", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🥶", "❄️", "🫶", "☕"], "background": {"colors": ["#1D4ED8", "#0F172A"], "material_blur": "thin"}, "icon": {"type": "emoji", "data": "🥶"}}, "sort_order": 13},
                    {"overlay_id": "caption:x3b8e4d2", "source": "remote", "caption": {"type": "static_content", "text": "Mưa buồn overthinking vãi ò", "text_color": "#E0F2FE", "max_lines": 1, "effect": "snow", "suggested_reactions": ["😭", "🌧️", "🎧", "💔"], "background": {"colors": ["#1E3A5F", "#0B132B"], "material_blur": "regular"}, "icon": {"type": "emoji", "data": "🌧️"}}, "sort_order": 14},
                    {"overlay_id": "caption:x9f1c6a3", "source": "remote", "caption": {"type": "static_content", "text": "Dịu keo vậy ai chịu nổi", "text_color": "#4A0E2E", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🌸", "🥰", "🫶", "🤍"], "background": {"colors": ["#FF9EBB", "#FFD6E7"]}, "icon": {"type": "emoji", "data": "🌸"}}, "sort_order": 15},
                    {"overlay_id": "caption:x5e2d8b4", "source": "remote", "caption": {"type": "static_content", "text": "Đéo ngủ được nghe nhạc chill", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["😴", "🎧", "💜", "🌙"], "background": {"colors": ["#6D28D9", "#1E1B4B"]}, "icon": {"type": "emoji", "data": "🎧"}}, "sort_order": 16},
                    {"overlay_id": "caption:x8a4f1c5", "source": "remote", "caption": {"type": "static_content", "text": "Đỉnh nóc kịch trần mấy ní ơi", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🥳", "🎆", "🔥", "💯"], "background": {"colors": ["#EC4899", "#7C3AED"]}, "icon": {"type": "emoji", "data": "🥳"}}, "sort_order": 17},
                    {"overlay_id": "caption:x2d7b5e6", "source": "remote", "caption": {"type": "static_content", "text": "Mê chữ ê kéo dài vcl", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["😻", "💗", "🥰", "💋"], "background": {"colors": ["#FF416C", "#FF85A2"]}, "icon": {"type": "emoji", "data": "😻"}}, "sort_order": 18},
                    {"overlay_id": "caption:x6c3e9a7", "source": "remote", "caption": {"type": "static_content", "text": "Cú đêm hệ đéo biết ngủ", "text_color": "#E0E7FF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["👻", "🌙", "✨", "💀"], "background": {"colors": ["#312E81", "#090D24"]}, "icon": {"type": "emoji", "data": "🌙"}}, "sort_order": 19},
                    {"overlay_id": "caption:x4d8b1e8", "source": "remote", "caption": {"type": "static_content", "text": "Rớt liêm sỉ nhưng vui là được", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🤡", "😂", "🎉", "💀"], "background": {"colors": ["#9333EA", "#EC4899"]}, "icon": {"type": "emoji", "data": "🤡"}}, "sort_order": 20},
                    {"overlay_id": "caption:x9a1b2c9", "source": "remote", "caption": {"type": "static_content", "text": "Bật chế độ vô tri kệ mẹ đời", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🤯", "🌌", "✨", "💀"], "background": {"colors": ["#4338CA", "#0F172A"]}, "icon": {"type": "emoji", "data": "🌌"}}, "sort_order": 21},
                    {"overlay_id": "caption:x0b2c3da", "source": "remote", "caption": {"type": "static_content", "text": "Slay cháy phố vcl luôn á", "text_color": "#FFFFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🔥", "💯", "⚡", "😍"], "background": {"colors": ["#F97316", "#DC2626"]}, "icon": {"type": "emoji", "data": "🔥"}}, "sort_order": 22},
                    {"overlay_id": "caption:x1c3d4eb", "source": "remote", "caption": {"type": "static_content", "text": "Chạy deadline sml cứu tao", "text_color": "#E6FFFF", "max_lines": 1, "effect": "snow", "suggested_reactions": ["🫠", "💀", "😭", "☕"], "background": {"colors": ["#0EA5E9", "#1E293B"]}, "icon": {"type": "emoji", "data": "🫠"}}, "sort_order": 23},
                    {"overlay_id": "caption:x2d4e5fc", "source": "remote", "caption": {"type": "static_content", "text": "Flex nhẹ cái nết hệ Gold", "text_color": "#FFF7D1", "max_lines": 1, "effect": "snow", "suggested_reactions": ["👑", "💛", "💎", "🔥"], "background": {"colors": ["#D97706", "#451A03"]}, "icon": {"type": "emoji", "data": "👑"}}, "sort_order": 24},
                ]
            },
            {
                section: "🎨 Tình yêu & Cơm chó 💕",
                items: [
                    { overlay_id: "caption:em_nho_anhh", source: "remote", caption: { background: { colors: ["#FF6B81", "#FF8E9E", "#FFB3C6"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "em nhớ anhh", text_color: "#8C1938", type: "static_content" } },
                    { overlay_id: "caption:nho_anh_phien", source: "remote", caption: { background: { colors: ["#F0B5CB", "#F6D0DF", "#DCCAF0"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "nhớ anh tới mức hơi phiền", text_color: "#70445A", type: "static_content" } },
                    { overlay_id: "caption:i_love_you", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "i love you", text_color: "#8A304F", type: "static_content" } },
                    { overlay_id: "caption:yeu_cuc_dang", source: "remote", caption: { background: { colors: ["#F2B5C8", "#F8D5D9", "#F6E5D2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "yêu cục dàng", text_color: "#754454", type: "static_content" } },
                    { overlay_id: "caption:yeu_emmm", source: "remote", caption: { background: { colors: ["#F2AFC6", "#F7C9D9", "#E5CFF4"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "Yeu Emmm", text_color: "#70445C", type: "static_content" } },
                    { overlay_id: "caption:yeu_anhhh", source: "remote", caption: { background: { colors: ["#B8C9F2", "#D5DDF8", "#E8CFF0"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "Yeu Anhhh", text_color: "#414C72", type: "static_content" } },
                    { overlay_id: "caption:baby_love", source: "remote", caption: { background: { colors: ["#FFB6C1", "#FF69B4", "#FF1493"] }, icon: { data: "🧸", type: "emoji" }, max_lines: 1, text: "Baby Love 💖", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:muon_duoc_om", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF"] }, icon: { data: "🫂", type: "emoji" }, max_lines: 1, text: "Muốn được ôm", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cho_hun_mieng", source: "remote", caption: { background: { colors: ["#F3AFC7", "#F8D0D8", "#F4C9BB"] }, icon: { data: "😘", type: "emoji" }, max_lines: 1, text: "cho hun miếng coi", text_color: "#754252", type: "static_content" } },
                    { overlay_id: "caption:me_anh_me_ngu", source: "remote", caption: { background: { colors: ["#C4C8EF", "#DED3F4", "#EBCDE4"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "mê anh hơn mê ngủ", text_color: "#4F4770", type: "static_content" } },
                    { overlay_id: "caption:be_be_can_do", source: "remote", caption: { background: { colors: ["#FF8FAB", "#FFC2D1", "#FFE5EC"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "em bé cần được dỗ", text_color: "#812D4A", type: "static_content" } },
                    { overlay_id: "caption:iu_thi_noi", source: "remote", caption: { background: { colors: ["#FFD166", "#FFE8A3", "#FFF3D0"] }, icon: { data: "🤭", type: "emoji" }, max_lines: 1, text: "iu thì nói, đừng có ngại", text_color: "#704510", type: "static_content" } },
                    { overlay_id: "caption:iu_hong_thi_bao", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF9999", "#FFD1C9"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "iu hong thì bảo", text_color: "#812626", type: "static_content" } },
                    { overlay_id: "caption:anh_thuong_em", source: "remote", caption: { background: { colors: ["#A0C4FF", "#BDE0FE", "#DFF3FF"] }, icon: { data: "🥹", type: "emoji" }, max_lines: 1, text: "anh có thương em thiệt hong", text_color: "#23466F", type: "static_content" } },
                    { overlay_id: "caption:yeu_em_nhiem_vu", source: "remote", caption: { background: { colors: ["#B7E4C7", "#D8F3DC", "#F0FFF1"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "yêu em là nhiệm vụ cả đời", text_color: "#24563A", type: "static_content" } },
                    { overlay_id: "caption:crush_nhin", source: "remote", caption: { background: { colors: ["#CDB4DB", "#E2CFEA", "#F3E5F5"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "crush nhìn em một cái là xong", text_color: "#593B68", type: "static_content" } },
                    { overlay_id: "caption:ngoai_le_cua_em", source: "remote", caption: { background: { colors: ["#80CBC4", "#B2DFDB", "#E0F2F1"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "anh là ngoại lệ của em", text_color: "#205953", type: "static_content" } },
                    { overlay_id: "caption:dang_ban_tuong_tu", source: "remote", caption: { background: { colors: ["#1A2980", "#26D0CE"] }, icon: { data: "💭", type: "emoji" }, max_lines: 1, text: "Đang bận tương tư", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:mac_bay_tinh_yeu", source: "remote", caption: { background: { colors: ["#EE9CA7", "#FFDDE1"] }, icon: { data: "💘", type: "emoji" }, max_lines: 1, text: "Mắc bẫy tình yêu", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:minh_cuoi_nhau", source: "remote", caption: { background: { colors: ["#F0B8CD", "#F7D4DF", "#E7C9EF"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "hông ấy mình cưới nhau đi", text_color: "#70465B", type: "static_content" } },
                    { overlay_id: "caption:wedding_time", source: "remote", caption: { background: { colors: ["#FFE4E1", "#E73C7E"] }, icon: { data: "💍", type: "emoji" }, max_lines: 1, text: "Wedding Time!", localized_text: { en: "Wedding Time!", vn: "Đám cưới nè!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dating_time", source: "remote", caption: { background: { colors: ["#E91E63", "#F44336"] }, icon: { data: "💕", type: "emoji" }, max_lines: 1, text: "Dating Time!", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuong_love_hoa_ra_lop", source: "remote", caption: { background: { colors: ["#C9184A", "#FF4D6D", "#FFB3C6"] }, icon: { data: "❤️‍🩹", type: "emoji" }, max_lines: 1, text: "Tưởng love hoá ra lốp", text_color: "#64152F", type: "static_content" } },
                    { overlay_id: "caption:cam_thay_hanh_phuc", source: "remote", caption: { background: { colors: ["#EC407A", "#F8BBD0"] }, icon: { data: "🇻🇳", type: "emoji" }, max_lines: 1, text: "Cảm thấy hạnh phúc", localized_text: { en: "Feeling Happy", vn: "Cảm thấy hạnh phúc" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:cho_anh_chut_thoi", source: "remote", caption: { background: { colors: ["#F4A6B7", "#F6BFA6", "#F8D9A0"] }, icon: { data: "heart.fill", type: "sf_symbol", color: "#E85D75" }, max_lines: 1, text: "Chờ anh chút thôi", text_color: "#593744", type: "static_content" } },
                ]
            },
            {
                section: "🎨 Gen Z & Xéo xắt 💅",
                items: [
                    { overlay_id: "caption:feeling_cute", source: "remote", caption: { background: { colors: ["#F8BBD0", "#E91E63"] }, icon: { data: "🌷", type: "emoji" }, max_lines: 1, text: "Feeling Cute", localized_text: { en: "Feeling Cute", vn: "Cảm thấy dthw" }, text_color: "#FFFFFFE5", type: "static_content" } },
                    { overlay_id: "caption:cutie_pie", source: "remote", caption: { background: { colors: ["#FFDEE9", "#FFB6C1", "#FF9AA2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Cutie Pie 🌸", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hello_kitty", source: "remote", caption: { background: { colors: ["#FFD1DC", "#FFB7C5", "#FFC0CB"] }, icon: { data: "🌸", type: "emoji" }, max_lines: 1, text: "Hello Kitty 🐱", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ngoan_xinh_iu", source: "remote", caption: { background: { colors: ["#F3C1D4", "#F8DDE5", "#E8CFF0"] }, icon: { data: "💗", type: "emoji" }, max_lines: 1, text: "ngoan xinh iu của ai đây", text_color: "#71465D", type: "static_content" } },
                    { overlay_id: "caption:xinh_dep_tuyet_voi", source: "remote", caption: { background: { colors: ["#FC5C7D", "#6A82FB"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh đẹp tuyệt vời", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hom_nay_slay", source: "remote", caption: { background: { colors: ["#C5B5E8", "#DDD0F2", "#F0C9DD"] }, icon: { type: "sf_symbol", data: "sparkles", color: "#514368" }, max_lines: 1, text: "hôm nay cũng slay", text_color: "#514368", type: "static_content" } },
                    { overlay_id: "caption:tinh_hoa_hoi_tu", source: "remote", caption: { background: { image: { type: "image", data: "star_sign_background", source: "local" }, colors: ["#FFD700", "#FF8C00"] }, icon: { type: "sf_symbol", data: "wand.and.sparkles", color: "#000000E6" }, max_lines: 1, text: "Tinh hoa hội tụ", text_color: "#000000E6", type: "static_content" } },                    
                    { overlay_id: "caption:xinh_gai_an_phim_1", source: "remote", caption: { background: { colors: ["#F77062", "#FE5196"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "Xinh gái ấn phím 1", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:xinh_la_tai_nang", source: "remote", caption: { background: { colors: ["#F0B5CA", "#F5D2DD", "#EAD1F0"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "xinh là một loại tài năng", text_color: "#70435B", type: "static_content" } },
                    { overlay_id: "caption:dep_trai_co_gi_sai", source: "remote", caption: { background: { colors: ["#FF5722", "#FFC107"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Đẹp trai có gì sai", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:dep_khong_ly_do", source: "remote", caption: { background: { colors: ["#E5B7CD", "#F0D0DC", "#DCCCF0"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "đẹp không cần lý do", text_color: "#67455C", type: "static_content" } },
                    { overlay_id: "caption:cha_nay_tu_luyen_ghe", source: "remote", caption: { background: { colors: ["#FFDEE9", "#B5FFFC", "#FAD0C4", "#FFD1FF"] }, icon: { data: "🪞", type: "emoji" }, max_lines: 1, text: "Cha này tự luyến ghê", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:phu_tinh_khong_phu_ban", source: "remote", caption: { background: { colors: ["#8E2DE2", "#4A00E0"] }, icon: { data: "🕶️", type: "emoji" }, max_lines: 1, text: "Phụ tình không phụ bản", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:main_character", source: "remote", caption: { background: { colors: ["#D6B8E8", "#E8CDEB", "#F3D2D9"] }, icon: { type: "sf_symbol", data: "movieclapper.fill", color: "#5A4366" }, max_lines: 1, text: "main character của cuộc đời mình", text_color: "#5A4366", type: "static_content" } },
                    { overlay_id: "caption:vibe_khong_phai_ai", source: "remote", caption: { background: { colors: ["#80D8FF", "#A0F0E0", "#D9FFF5"] }, icon: { data: "🪩", type: "emoji" }, max_lines: 1, text: "vibe này ko phải ai cũng có", text_color: "#174C58", type: "static_content" } },
                    { overlay_id: "caption:khi_chat", source: "remote", caption: { background: { colors: ["#FFB36B", "#FFD49B", "#FFF0C2"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "không hoàn hảo nhưng có khí chất", text_color: "#713D20", type: "static_content" } },
                    { overlay_id: "caption:sieu_cap_ba_khi", source: "remote", caption: { background: { colors: ["#EC407A", "#F44336"] }, icon: { data: "🐉", type: "emoji" }, max_lines: 1, text: "siêu cấp bá khí", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ba_khi", source: "remote", caption: { background: { colors: ["#8EACCD", "#B5C8DE", "#D7C7E6"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "bá khí ngang ngược", text_color: "#35475D", type: "static_content" } },
                    { overlay_id: "caption:du_ba_khi_chua", source: "remote", caption: { background: { colors: ["#CBB4DE", "#DFCBEA", "#F2E3F7"] }, icon: { data: "👑", type: "emoji" }, max_lines: 1, text: "Đủ bá khí chưa?", text_color: "#4C385C", type: "static_content" } },
                    { overlay_id: "caption:oach_xa_lach", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "🥬", type: "emoji" }, max_lines: 1, text: "oách xà lách", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cung_cung_di", source: "remote", caption: { background: { colors: ["#FF7043", "#FF8A50", "#FFCA70"] }, icon: { data: "🚀", type: "emoji" }, max_lines: 1, text: "Cũng cứng đi", text_color: "#592313", type: "static_content" } },
                    { overlay_id: "caption:ra_duong_ne_moi_anh", source: "remote", caption: { background: { colors: ["#BCC5D6", "#D7DEEA", "#EDE8F5"] }, icon: { data: "🕶️", type: "emoji" }, max_lines: 1, text: "Ra đường nể mỗi anh", text_color: "#384358", type: "static_content" } },
                    { overlay_id: "caption:nhin_la_biet_uy_tin", source: "remote", caption: { background: { colors: ["#2980B9", "#2C3E50"] }, icon: { data: "👌", type: "emoji" }, max_lines: 1, text: "Nhìn là biết uy tín", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:flex_den_hoi_tho_cuoi", source: "remote", caption: { background: { colors: ["#00BFA5", "#64E8C8", "#C4FFF0"] }, icon: { data: "💎", type: "emoji" }, max_lines: 1, text: "Flex đến hơi thở cuối", text_color: "#064D43", type: "static_content" } },
                    { overlay_id: "caption:tui_khong_hon_thua", source: "remote", caption: { background: { colors: ["#8E2430", "#C0394B", "#F08A8E"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "tui không hơn thua, tui hơn hẳn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:hon_hom_qua", source: "remote", caption: { background: { colors: ["#B9D7D0", "#D6E6D7", "#E8DFC6"] }, icon: { data: "🫶", type: "emoji" }, max_lines: 1, text: "tui không hơn ai, tui hơn hôm qua", text_color: "#3F554E", type: "static_content" } },
                    { overlay_id: "caption:khong_phai_gu", source: "remote", caption: { background: { colors: ["#FF6F91", "#FF9A9E", "#FFD1BA"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "không phải gu của tất cả, may quá", text_color: "#70243D", type: "static_content" } },
                    { overlay_id: "caption:quan_trong_lam", source: "remote", caption: { background: { colors: ["#7566D9", "#9B8AFB", "#D2C8FF"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "ủa tưởng mình quan trọng lắm?", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:cai_net_ky", source: "remote", caption: { background: { colors: ["#B7D96C", "#D9ED9A", "#F1F7C8"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "cái nết kỳ ghê", text_color: "#35451B", type: "static_content" } },
                    { overlay_id: "caption:ghet_dua_kia_ghe", source: "remote", caption: { background: { colors: ["#52647A", "#7D91A8", "#BBC9D8"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "ghét đứa kia ghê 😒", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:khong_ghet_khong_ua", source: "remote", caption: { background: { colors: ["#FFAB40", "#FFD180", "#FFF0C2"] }, icon: { data: "😒", type: "emoji" }, max_lines: 1, text: "không ghét, chỉ không ưa", text_color: "#633B12", type: "static_content" } },
                    { overlay_id: "caption:toi_song_the_day", source: "remote", caption: { background: { colors: ["#202124", "#525866", "#AAB2C0"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Tôi sống thế đấy", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:che_manh", source: "remote", caption: { background: { colors: ["#FF4E50", "#F9D423"] }, icon: { data: "👎", type: "emoji" }, max_lines: 1, text: "Chê mạnh", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:chua_du_wow", source: "remote", caption: { background: { colors: ["#FFD1DC", "#FFB7C5", "#FFE4E1"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "Chưa đủ wow", text_color: "#6E4254", type: "static_content" } },
                    { overlay_id: "caption:roi_let_luon", source: "remote", caption: { background: { colors: ["#FF9A9E", "#FECFEF", "#FBC2EB", "#A6C1EE"] }, icon: { data: "💅", type: "emoji" }, max_lines: 1, text: "rồi lét luôn", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:roi_gay_luon", source: "remote", caption: { background: { colors: ["#FF6EC7", "#7873F5", "#4ADEDE", "#FFE66D"] }, icon: { data: "🌈", type: "emoji" }, max_lines: 1, text: "rồi gay luôn", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dang_truc_tiep", source: "remote", caption: { background: { colors: ["#0000001A", "#0000001A"], material_blur: "regular" }, icon: { data: "circle.fill", type: "sf_symbol", color: "#FF3B5C" }, max_lines: 1, text: "ĐANG TRỰC TIẾP", text_color: "#FFFFFF", type: "static_content" } },                
                ]
            },
            {
                section: "🎨 Meme & Hài hước 🤡",
                items: [
                    { overlay_id: "caption:cuoi_vcl_m_oi", source: "remote", caption: { background: { colors: ["#F7971E", "#FFD200", "#FFEE58"] }, icon: { data: "😂", type: "emoji" }, max_lines: 1, text: "Cười vcl m oi", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:cuoi_xiu", source: "remote", caption: { background: { colors: ["#FFEB3B", "#FF9800"] }, icon: { data: "😎", type: "emoji" }, max_lines: 1, text: "Cười xỉu", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:luon_vui_tuoi", source: "remote", caption: { background: { colors: ["#00F2FE", "#4FACFE"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "Luôn vui tươi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:nau_xoi", source: "remote", caption: { background: { colors: ["#B8E04A", "#D9F477", "#F5FFB8"] }, icon: { data: "🙀", type: "emoji" }, max_lines: 1, text: "Nấu xói", text_color: "#394713", type: "static_content" } },
                    { overlay_id: "caption:con_vien_la_lan", source: "remote", caption: { background: { colors: ["#A8C3A0", "#DCE5D1"] }, icon: { data: "🍂", type: "emoji" }, max_lines: 1, text: "côn viên lá làn", text_color: "#344536", type: "static_content" } },
                    { overlay_id: "caption:gian_dang_iu_hong", source: "remote", caption: { background: { colors: ["#A8E6CF", "#D4F1BE", "#FFF1B6"] }, icon: { data: "🪳", type: "emoji" }, max_lines: 1, text: "Gián đáng iu hong", text_color: "#315847", type: "static_content" } },
                    { overlay_id: "caption:am_cha_hui", source: "remote", caption: { background: { colors: ["#F1C0D2", "#F5D9E1", "#E7D1F2"] }, icon: { data: "🎀", type: "emoji" }, max_lines: 1, text: "ăm chã húi, bà chã hơm", text_color: "#70475C", type: "static_content" } },
                    { overlay_id: "caption:hong_drama", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057", "#F27121"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Hóng drama", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ke_chuyen_nghe_choi", source: "remote", caption: { background: { colors: ["#8A2387", "#E94057"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "Kể chuyện nghe chơi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:drama_ai_hong", source: "remote", caption: { background: { colors: ["#F0C4A8", "#F3D8B8", "#D8C6E5"] }, icon: { data: "🍿", type: "emoji" }, max_lines: 1, text: "thân ai nấy lo, drama ai nấy hóng", text_color: "#624736", type: "static_content" } },
                    { overlay_id: "caption:check_var", source: "remote", caption: { background: { colors: ["#11998E", "#38EF7D"] }, icon: { data: "📺", type: "emoji" }, max_lines: 1, text: "Check VAR liền", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:co_bien_co_bien", source: "remote", caption: { background: { colors: ["#FF512F", "#F09819", "#FFD200"] }, icon: { type: "sf_symbol", data: "light.beacon.max.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "Có biến có biến", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:so_ho_la_bao", source: "remote", caption: { background: { colors: ["#F5B8A9", "#F6D0B2", "#E8BFCB"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "sơ hở là báo", text_color: "#713F40", type: "static_content" } },
                    { overlay_id: "caption:bot_bao", source: "remote", caption: { background: { colors: ["#7AA6C2", "#B0C9D9", "#DCE8EF"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "bớt báo giùm cái", text_color: "#29485D", type: "static_content" } },
                    { overlay_id: "caption:ai_so_thi_di_ve", source: "remote", caption: { background: { colors: ["#B71C1C", "#FF5722"] }, icon: { data: "🏃", type: "emoji" }, max_lines: 1, text: "ai sợ thì đi về", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:chay_ngay_di", source: "remote", caption: { background: { colors: ["#D31027", "#EA384D"] }, icon: { data: "🏃💨", type: "emoji" }, max_lines: 1, text: "Chạy ngay đi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:len_chua_khong_biet_lay_ai", source: "remote", caption: { background: { colors: ["#D7CCC8", "#EFEBE9", "#F5F5F0"] }, icon: { data: "🙏🥺", type: "emoji" }, max_lines: 1, text: "lên chùa không biết lạy ai", text_color: "#5D4037", type: "static_content" } },
                    { overlay_id: "caption:dam_nhau_khong", source: "remote", caption: { background: { colors: ["#E53935", "#FF7043"] }, icon: { data: "🥊", type: "emoji" }, max_lines: 1, text: "đấm nhau không", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hao_han", source: "remote", caption: { background: { colors: ["#292E49", "#8E3B46", "#E09F3E"] }, icon: { data: "🗡️", type: "emoji" }, max_lines: 1, text: "Hảo hán", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:con_cai_nit", source: "remote", caption: { background: { colors: ["#D7CCC8", "#8D6E63"] }, icon: { data: "🧶", type: "emoji" }, max_lines: 1, text: "còn cái nịt", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:minh_la_lop", source: "remote", caption: { background: { colors: ["#263238", "#455A64"] }, icon: { data: "🛞", type: "emoji" }, max_lines: 1, text: "Mình là lốp", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hay_ra_de_qua_a", source: "remote", caption: { background: { colors: ["#FFF59D", "#80DEEA"] }, icon: { data: "🥺", type: "emoji" }, max_lines: 1, text: "Hay ra dẻ quá à!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:mac_co_qua_hai_oi", source: "remote", caption: { background: { colors: ["#FFB74D", "#F8BBD0"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "Mắc cỡ quá hai ơi", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:than_chua_ma_don", source: "remote", caption: { background: { colors: ["#607D8B", "#37474F"] }, icon: { data: "😔", type: "emoji" }, max_lines: 1, text: "Thân chưa mà dỡn", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ai_muon", source: "remote", caption: { background: { colors: ["#FF6B35", "#FF9F1C", "#FFE0A3"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "ủa rồi ai mượn?", text_color: "#6B2814", type: "static_content" } },
                    { overlay_id: "caption:co_ra_dai_khong", source: "remote", caption: { background: { colors: ["#FF4D6D", "#FF8E72", "#FFD6A5"] }, icon: { data: "😭", type: "emoji" }, max_lines: 1, text: "có ra dại không", text_color: "#6B1833", type: "static_content" } },
                    { overlay_id: "caption:he_dieu_hanh_la", source: "remote", caption: { background: { colors: ["#287271", "#57A99A", "#B5E5D5"] }, icon: { data: "🤨", type: "emoji" }, max_lines: 1, text: "bạn mình nhưng hệ điều hành lạ", text_color: "#153F3D", type: "static_content" } },
                    { overlay_id: "caption:ai_cung_khac", source: "remote", caption: { background: { colors: ["#343A40", "#59636E", "#AAB4BE"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "ai rồi cũng khác, riêng bạn thì lạ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:khong_vua_long", source: "remote", caption: { background: { colors: ["#D5A64B", "#E8C979", "#FFF0BF"] }, icon: { data: "😌", type: "emoji" }, max_lines: 1, text: "sống sao cho vừa lòng thiên hạ? thôi khỏi", text_color: "#594015", type: "static_content" } },
                    { overlay_id: "caption:boc_trung_sit_rit", source: "remote", caption: { background: { colors: ["#9C27B0", "#7B1FA2"] }, icon: { data: "🎁", type: "emoji" }, max_lines: 1, text: "Bóc trúng sít rịt", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:hen_lam_moi_xui_duoc_vay_a", source: "remote", caption: { background: { colors: ["#00BCD4", "#0097A7"] }, icon: { data: "😅", type: "emoji" }, max_lines: 1, text: "Hên lắm mới xui được vậy á", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:giam_suc_manh_con_tuong", source: "remote", caption: { background: { colors: ["#4CAF50", "#00BCD4"] }, icon: { data: "🎮", type: "emoji" }, max_lines: 1, text: "Giảm sức mạnh con tướng", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:phu_huynh_dung_xem", source: "remote", caption: { background: { colors: ["#FF0844", "#FFB199"] }, icon: { data: "🙈", type: "emoji" }, max_lines: 1, text: "Phụ huynh đừng xem", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:khong_van_de_gi_luon", source: "remote", caption: { background: { colors: ["#087E8B", "#39B8A5", "#B8F2E6"] }, icon: { data: "👌", type: "emoji" }, max_lines: 1, text: "Không vấn đề gì luôn", text_color: "#103F43", type: "static_content" } },
                    { overlay_id: "caption:bung_no", source: "remote", caption: { background: { colors: ["#FF6B6B", "#FF8E53", "#FFD166"] }, icon: { data: "💥", type: "emoji" }, max_lines: 1, text: "Bùng nổ", text_color: "#702B16", type: "static_content" } },
                    { overlay_id: "caption:xin_vinh_biet_cu", source: "remote", caption: { background: { colors: ["#232526", "#414345"] }, icon: { data: "🕯️", type: "emoji" }, max_lines: 1, text: "Xin vĩnh biệt cụ", text_color: "#FFFFFFE6", type: "static_content" } }
                ]
            },
            {
                section: "🎨 Daily & Đời sống ☕",
                items: [
                    { overlay_id: "caption:ngay_moi_vui_ve", source: "remote", caption: { background: { colors: ["#FFB703", "#FFD166", "#FFF0A8"] }, icon: { data: "☀️", type: "emoji" }, max_lines: 1, text: "Ngày mới vui vẻ", text_color: "#69420A", type: "static_content" } },
                    { overlay_id: "caption:coffee_time", source: "remote", caption: { background: { colors: ["#4E342E", "#8D6E63"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Coffee Time!", localized_text: { en: "Coffee Time!", vn: "Giờ uống cà phê!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:matcha_latte", source: "remote", caption: { background: { colors: ["#C8E6C9", "#A5D6A7", "#81C784"] }, icon: { data: "🍃", type: "emoji" }, max_lines: 1, text: "Matcha Latte 🍵", text_color: "#1B5E20E6", type: "static_content" } },
                    { overlay_id: "caption:mixue_time", source: "remote", caption: { background: { colors: ["#FFF9C4", "#F8BBD0"] }, icon: { data: "🍦", type: "emoji" }, max_lines: 1, text: "Mixue Time!", localized_text: { en: "Mixue Time!", vn: "Giờ Mixue!" }, text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:tien_mua_tra_sua", source: "remote", caption: { background: { colors: ["#D7B77D", "#EAD6AA", "#F5E7CC"] }, icon: { data: "🧋", type: "emoji" }, max_lines: 1, text: "tiền không mua được tất cả, nhưng mua được trà sữa", text_color: "#5D472B", type: "static_content" } },
                    { overlay_id: "caption:an_com_chua", source: "remote", caption: { background: { colors: ["#FF9800", "#F57C00"] }, icon: { data: "🍽️", type: "emoji" }, max_lines: 1, text: "Ăn cơm chưa?", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:dinner_time", source: "remote", caption: { background: { colors: ["#FFCCBC", "#FF8A80"] }, icon: { data: "🍽️", type: "emoji" }, max_lines: 1, text: "Dinner Time!", localized_text: { en: "Dinner Time!", vn: "Giờ ăn tối!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:di_choi_khong", source: "remote", caption: { background: { colors: ["#E91E63", "#C2185B"] }, icon: { data: "✈️", type: "emoji" }, max_lines: 1, text: "Đi chơi không?", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuyet_voi_uong_nao", source: "remote", caption: { background: { colors: ["#F0C58E", "#F5D9A9", "#EBC6B8"] }, icon: { data: "🥂", type: "emoji" }, max_lines: 1, text: "tuyệt vời, uống nào!", text_color: "#65462D", type: "static_content" } },
                    { overlay_id: "caption:shopping_time", source: "remote", caption: { background: { colors: ["#B3E5FC", "#FFFFFF"] }, icon: { data: "🛍️", type: "emoji" }, max_lines: 1, text: "Shopping Time!", localized_text: { en: "Shopping Time!", vn: "Giờ mua sắm!" }, text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:cinema_time", source: "remote", caption: { background: { colors: ["#1A237E", "#455A64"] }, icon: { data: "🎬", type: "emoji" }, max_lines: 1, text: "Cinema Time!", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:tuyet_doi_dien_anh", source: "remote", caption: { background: { colors: ["#455A64", "#263238"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Tuyệt đối điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:qua_la_dien_anh", source: "remote", caption: { background: { colors: ["#26A69A", "#00897B"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Quá là điện ảnh", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:locket_time", source: "remote", caption: { background: { colors: ["#ECEFF1", "#B3E5FC"] }, icon: { data: "📷", type: "emoji" }, max_lines: 1, text: "Locket Time!", text_color: "#000000E6", type: "static_content" } },
                    { overlay_id: "caption:chilling_time", source: "remote", caption: { background: { colors: ["#E1BEE7", "#F8BBD0"] }, icon: { data: "🌴", type: "emoji" }, max_lines: 1, text: "Chilling Time!", localized_text: { en: "Chilling Time!", vn: "Giờ thư giãn!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:graduation_day", source: "remote", caption: { background: { colors: ["#1A237E", "#283593"] }, icon: { data: "🎓", type: "emoji" }, max_lines: 1, text: "Happy Graduation Day!", localized_text: { en: "Happy Graduation Day!", vn: "Chúc mừng tốt nghiệp!" }, text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:bien_oiiii", source: "remote", caption: { background: { colors: ["#56CFE1", "#72EFDD", "#B8F3FF"] }, icon: { data: "🌊", type: "emoji" }, max_lines: 1, text: "Biển ơiiii", text_color: "#124559", type: "static_content" } },
                    { overlay_id: "caption:rainy_day", source: "remote", caption: { background: { image: { type: "image", data: "cloud_cover", source: "local" }, colors: ["#6D4C41", "#8D6E63", "#BCAAA4"] }, icon: { data: "☕", type: "emoji" }, max_lines: 1, text: "Rainy Day ☕🌧️", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:cam_lanh", source: "remote", caption: { background: { colors: ["#2193B0", "#6DD5ED"] }, icon: { data: "🤧", type: "emoji" }, max_lines: 1, text: "Cảm lạnh", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:bau_troi_da_ly_huong", source: "remote", caption: { background: { colors: ["#B8A1D9", "#D8C6E8", "#A9B8E8"] }, icon: { type: "sf_symbol", data: "cloud.moon.fill", color: "#FFFFFF" }, max_lines: 1, text: "nhìn bầu trời màu dạ lý hương", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:night_vibes", source: "remote", caption: { background: { colors: ["#B993D6", "#8CA6DB", "#C9B1FF"] }, icon: { data: "🪐", type: "emoji" }, max_lines: 1, text: "Night Vibes 🌌", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:2am_thoughts", source: "remote", daily_start_hour: 1, daily_end_hour: 3, caption: { background: { colors: ["#0F2027", "#203A43", "#2C5364"] }, icon: { type: "sf_symbol", data: "cloud.bolt.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "2:00 AM Thoughts 🌙", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:ngu_ngon", source: "remote", caption: { background: { colors: ["#3F51B5", "#1A237E"] }, icon: { type: "sf_symbol", data: "moon.zzz.fill", color: "#FFFFFFE6" }, max_lines: 1, text: "Ngủ ngon", text_color: "#FFFFFFE6", type: "static_content" } },
                    { overlay_id: "caption:sweet_dream", source: "remote", caption: { background: { colors: ["#A1C4FD", "#C2E9FB", "#E0F7FA"] }, icon: { data: "☁️", type: "emoji" }, max_lines: 1, text: "Sweet Dream 🧊", text_color: "#1A237EE6", type: "static_content" } },
                    { overlay_id: "caption:nhiem_vu_di_ngu", source: "remote", caption: { background: { colors: ["#172554", "#334EAC", "#91A7FF"] }, icon: { data: "🫡", type: "emoji" }, max_lines: 1, text: "nhiệm vụ hệ thống: đi ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:da_den_luc_tat_nguon", source: "remote", caption: { background: { colors: ["#283593", "#5C6BC0", "#B3C5FF"] }, icon: { data: "😴", type: "emoji" }, max_lines: 1, text: "đã đến lúc tắt nguồn", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:nao_nghi_lam_tay_van_online", source: "remote", caption: { background: { colors: ["#FF6B35", "#FF9F1C", "#FFE0A3"] }, icon: { data: "🤡", type: "emoji" }, max_lines: 1, text: "não nghỉ làm, tay vẫn online", text_color: "#672812", type: "static_content" } },
                    { overlay_id: "caption:buon_ngu_chua_chiu_ngu", source: "remote", caption: { background: { colors: ["#7B2CBF", "#B185DB", "#E0C3FC"] }, icon: { data: "🫠", type: "emoji" }, max_lines: 1, text: "buồn ngủ nhưng chưa chịu ngủ", text_color: "#39204F", type: "static_content" } },
                    { overlay_id: "caption:pin_nguoi_dung_con_1", source: "remote", caption: { background: { colors: ["#D62828", "#F77F00", "#FCBF49"] }, icon: { data: "🚨", type: "emoji" }, max_lines: 1, text: "cảnh báo: pin người dùng còn 1%", text_color: "#651515", type: "static_content" } },
                    { overlay_id: "caption:nhiem_vu_hom_nay_nam_im", source: "remote", caption: { background: { colors: ["#168AAD", "#52B69A", "#D9ED92"] }, icon: { data: "🛌", type: "emoji" }, max_lines: 1, text: "nhiệm vụ hôm nay: nằm im", text_color: "#17483F", type: "static_content" } },
                    { overlay_id: "caption:mai_tinh_nay_ngu", source: "remote", caption: { background: { colors: ["#343A40", "#6C757D", "#ADB5BD"] }, icon: { data: "💀", type: "emoji" }, max_lines: 1, text: "mai tính, nay ngủ", text_color: "#FFFFFF", type: "static_content" } },
                    { overlay_id: "caption:offline_de_hoi_sinh", source: "remote", caption: { background: { colors: ["#006D77", "#83C5BE", "#EDF6F9"] }, icon: { data: "💤", type: "emoji" }, max_lines: 1, text: "offline để hồi sinh", text_color: "#164E52", type: "static_content" } },
                ]
            },
        ])
    });

    Object.assign(obj.entries, {
        birthday_feature_config: "{\"profile_menu\":true,\"prompt_interval\":1209600,\"show_frame\":true}",
        calendar_friend_birthdays: "{\"fetching\":true,\"calendar_display\":true,\"feature_popup\":true,\"settings_visibility_toggle_enabled\":true,\"fetch_ttl_seconds\":86400}",
        time_travel_rewind_v2_enabled: "true",
        time_travel_rewind_v2_share_templates: "{\"templates\":[\"rounded_square\",\"grid_collage\",\"cutout_collage\",\"rounded_square_bold\",\"wall_calendar\"],\"random_order\":false}",
        rollcall_profile_memories_config: "{\"share_previews\":true,\"reactions\":true,\"current_week_placeholder\":true}",
        memory_notification_display_config: "{\"calendar_presentation_mode\":\"full\",\"badge_expiration_seconds\":172800,\"pending_memory_badge\":true}",
        rollcall_enabled: "true",
        rollcall_profile_button: "true",
        locket_yearbook_story_sharing_encouraged: "true",
        calendar_rewind_enabled: "true",
        rollcall_profile_memories_enabled: "true",
        rollcall_memories_streaks_enabled: "true"
    });

    Object.assign(obj.entries, {
        streak_reminders: "true",
        catch_up_show_nav_bar: "true",
        pad_server_friend_suggestions: "true",
        widget_last_sent_indicator: "true",
        widget_stale_state_enabled: "true",
        share_history_prompt_enabled: "true",
        show_no_friends_bottom_sheet: "true",
        share_history_config: JSON.stringify({ prompt_enabled: true, fetching_enabled: true })
    });

    // ===== Bật: Photobooth + Hẹn giờ chụp + Trả lời bằng ảnh =====
    Object.assign(obj.entries, {
        photobooth: "true",
        photobooth_enabled: "true",
        photo_booth_enabled: "true",
        photobooth_camera_enabled: "true",
        photobooth_strip_enabled: "true",
        photobooth_button_enabled: "true",
        photobooth_icon_enabled: "true",
        grid_capture_enabled: "true",
        multishot_enabled: "true",
        multi_shot_enabled: "true",
        camera_mode_options: JSON.stringify(["normal", "dual", "photobooth", "video"]),
        camera_modes_list: JSON.stringify(["normal", "dual", "photobooth", "video"]),
        timer_enabled: "true",
        camera_timer: "true",
        camera_timer_enabled: "true",
        self_timer_enabled: "true",
        camera_self_timer_enabled: "true",
        photo_timer_enabled: "true",
        capture_timer_enabled: "true",
        countdown_timer: "true",
        countdown_timer_enabled: "true",
        countdown_enabled: "true",
        camera_countdown_options: JSON.stringify([3, 5, 10]),
        reply_moment_photo_enabled: "true",
        photo_reply_enabled: "true",
        moment_photo_reply_enabled: "true",
        history_camera_reply_enabled: "true"
    });

    // Cổng video dài / cắt video / bộ lọc theo bot server (đặt enabled)
    enableGates(["camera_roll_video", "camera_roll_video_30s", "camera_roll_video_upload", "longer_video_30s",
         "photo_library_video", "can_upload_30s_video", "can_record_30s_video", "profileBadge", "video_30s",
         "video_60s", "streaks", "groups", "filter", "filters", "photo_filters", "ai_filters", "holiday_effects",
         "holiday_filters", "ar_filters", "camera_filter_button", "custom_filters", "create_filter",
         "extended_video_30s"], true);

    // Gộp thêm vào feature_gates và camera (giữ nguyên các giá trị cũ)
    enableGates(["photobooth", "photo_booth", "photobooth_mode", "photobooth_camera", "photobooth_strip",
         "photobooth_button", "photobooth_icon", "grid_capture", "camera_mode", "camera_modes",
         "camera_mode_button", "camera_timer", "countdown_timer", "timer", "countdown", "self_timer",
         "reply_moment_photo", "direct_message_camera_reply", "photo_reply", "moment_photo_reply",
         "reply_moment_with_photo", "history_photo_reply"], false);
    patchJ("camera", function (c) { c.timer = c.self_timer = c.countdown_timer = true; });


    // ===== Giao diện camera mới: viewfinder + hẹn giờ + photobooth (theo RemoteConfig c9d7d0aa) =====
    Object.assign(obj.entries, {
        ai_looks: "true",
        ai_looks_enabled: "true",
        camera_controls: "true",
        camera_controls_redesign: "true",
        camera_looks_enabled: "true",
        camera_lut: "true",
        camera_lut_enabled: "true",
        camera_luts: "true",
        camera_luts_enabled: "true",
        camera_mode: "true",
        camera_mode_button: "true",
        camera_mode_button_enabled: "true",
        camera_mode_enabled: "true",
        camera_mode_picker: "true",
        camera_mode_picker_enabled: "true",
        camera_mode_selector: "true",
        camera_mode_selector_enabled: "true",
        camera_modes: "true",
        camera_modes_enabled: "true",
        camera_presets_enabled: "true",
        camera_ultra_wide_enabled: "true",
        camera_viewfinder_controls: "true",
        camera_viewfinder_controls_enabled: "true",
        camera_volume_button_enabled: "true",
        camera_zoom_controls_enabled: "true",
        camera_zoom_enabled: "true",
        layout_picker_enabled: "true",
        locket_looks: "true",
        locket_looks_enabled: "true",
        looks: "true",
        looks_enabled: "true",
        viewfinder_controls: "true",
        viewfinder_controls_enabled: "true",
        viewfinder_redesign: "true",
        viewfinder_redesign_enabled: "true",
        zoom_controls: "true",
        zoom_controls_enabled: "true",
        zoom_selector_enabled: "true"
    });
    enableGates(["ai_looks", "aspect_ratio", "aspect_ratio_picker", "beauty_filter", "beauty_filters", "camera_color_filter", "camera_color_filters", "camera_controls", "camera_controls_redesign", "camera_controls_v2", "camera_filter", "camera_filter_palette", "camera_filter_sheet", "camera_filters", "camera_looks", "camera_lut", "camera_luts", "camera_mode", "camera_mode_button", "camera_mode_picker", "camera_mode_selector", "camera_mode_toggle", "camera_modes", "camera_modes_picker", "camera_presets", "camera_style_filter", "camera_style_filters", "camera_timer", "camera_ultra_wide", "camera_viewfinder_controls", "camera_zoom", "countdown", "countdown_timer", "custom_looks", "direct_message_camera_reply", "face_filter", "face_filters", "grid_capture", "history_activity_reply", "history_photo_reply", "layout_picker", "locket_looks", "looks", "moment_photo_reply", "overlay_navigator", "overlay_navigator_enabled", "overlay_picker", "overlay_picker_enabled", "overlays", "photo_booth", "photo_reply", "photobooth", "photobooth_button", "photobooth_camera", "photobooth_icon", "photobooth_mode", "photobooth_strip", "presets", "reply_moment_photo", "reply_moment_with_photo", "self_timer", "style_filter", "style_filters", "timer", "viewfinder_controls", "viewfinder_redesign", "zoom", "zoom_controls", "zoom_selector"], true);
    patchJ("camera", function (cam) {
        var add = {"ultra_wide": true, "ultraWide": true, "telephoto": true, "lanczos": true, "srgb": true, "flash_button": true, "flashButton": true, "volume_button": true, "volumeButton": true, "filters": true, "looks": true, "camera_filter": true, "microphone": true, "microphone_button": true, "microphoneButton": true, "camera_microphone": true, "cameraMicrophone": true, "camera_microphone_enabled": true, "cameraMicrophoneEnabled": true, "video_sound": true, "videoSound": true, "sound": true, "audio": true, "audio_enabled": true, "sound_enabled": true, "record_audio": true, "timer": true, "self_timer": true, "countdown_timer": true};
        Object.keys(add).forEach(function (k) { if (!(k in cam)) cam[k] = add[k]; });
    });

    // ===== Chọn kiểu máy ảnh (Digicam / Film / Instant...) + bộ lọc kiểu (theo RemoteConfig c9d7d0aa) =====
    Object.assign(obj.entries, {
        camera_style_filters: "true",
        style_filters: "true",
        style_filters_enabled: "true",
        camera_theme_enabled: "true",
        gold_camera_themes: "true",
        camera_themes: "[{\"uid\": \"gold\", \"title\": \"Gold\", \"background\": \"#1C1A17\", \"foreground\": \"#FFFFFF\", \"accent\": \"#E5C158\"}, {\"uid\": \"hotToGo\", \"title\": \"Hot To Go\", \"background\": \"#2A0B12\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FF4D4D\"}, {\"uid\": \"sunrise\", \"title\": \"Sunrise\", \"background\": \"#2A120A\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FF9E2C\"}, {\"uid\": \"jewelry\", \"title\": \"Jewelry\", \"background\": \"#241A08\", \"foreground\": \"#FFFFFF\", \"accent\": \"#FFB800\"}, {\"uid\": \"mist\", \"title\": \"Mist\", \"background\": \"#1E242B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#94A3B8\"}, {\"uid\": \"sea\", \"title\": \"Sea\", \"background\": \"#082220\", \"foreground\": \"#FFFFFF\", \"accent\": \"#14B8A6\"}, {\"uid\": \"neptune\", \"title\": \"Neptune\", \"background\": \"#0A1931\", \"foreground\": \"#FFFFFF\", \"accent\": \"#38BDF8\"}, {\"uid\": \"goulash\", \"title\": \"Goulash\", \"background\": \"#28110B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#EA580C\"}, {\"uid\": \"orbit\", \"title\": \"Orbit\", \"background\": \"#1B0B2E\", \"foreground\": \"#FFFFFF\", \"accent\": \"#A855F7\"}, {\"uid\": \"bubbleGum\", \"title\": \"Bubble Gum\", \"background\": \"#2B0C1E\", \"foreground\": \"#FFFFFF\", \"accent\": \"#F472B6\"}, {\"uid\": \"cloud\", \"title\": \"Cloud\", \"background\": \"#18222D\", \"foreground\": \"#FFFFFF\", \"accent\": \"#7DD3FC\"}, {\"uid\": \"crystal\", \"title\": \"Crystal\", \"background\": \"#082026\", \"foreground\": \"#FFFFFF\", \"accent\": \"#22D3EE\"}, {\"uid\": \"midnight\", \"title\": \"Midnight\", \"background\": \"#09090B\", \"foreground\": \"#FFFFFF\", \"accent\": \"#CBD5E1\"}]",
        camera_filter_palette: "true",
        camera_filter_palette_enabled: "true",
        overlay_picker_enabled: "true",
        presets_enabled: "true"
    });

Object.assign(obj.entries, {
    history_share_button_ellipsis_enabled: "true",
    chat_read_receipts: "true",
    chat_read_receipts_mark_as_delivered_extension: "true",
    direct_message_camera_enabled: "true",
    chat_list_friend_request_reminders_enabled: "true",
    use_reconfigure_items_for_reaction_updates: "true",
    history_activity_reply_enabled: "true",
    history_share_v2_enabled: "true",
    moment_share_v2_enabled: "true",
    photobooth_share_enabled: "true",
    screenshot_history_sharing_enabled: "true",
    send_to_self: "true",
    send_to_self_enabled: "true",
    share_carousel_enabled: "true",
    share_moment_v2_enabled: "true",
    share_sheet_enabled: "true",
    share_sheet_v2_enabled: "true",
    share_templates_enabled: "true"
});

Object.assign(obj.entries, {
    friends_sheet_prioritize_pending_requests: "true",
    friends_sheet_contact_permission_banner: "true",
    change_password_enabled: "true",
    server_friend_suggestions: "true",
    groups_known_moment_ids_enabled: "true",
    onboarding_group_chat_invite: "true",
    onboarding_widget_education_first: "true",
    onboarding_accept_invites_step: "true",
    onboarding_contact_permission_review_fix: "true",
    qr_code_discovery_tooltips_enabled: "true",
    persist_widget_setup_step: "true",
    clear_search_on_friend_add: "true",
    friends_cache_v2: "true"
});

Object.assign(obj.entries, {
    caption_is_multiline: "true",
    breaking_news_caption: "true",
    caption_enabled: "true",
    caption_options: "true",
    caption_prompts: "true",
    emoji_reaction_numeric_text_transition_enabled: "true",
    legacy_captions_enabled: "true",
    locket_count_caption: "true",
    locket_count_caption_enabled: "true",
    quote_caption: "true",
    quote_caption_enabled: "true",
    quote_captions_enabled: "true"
});

Object.assign(obj.entries, {
    app_icon_beta: "true",
    birthday_frame_enabled: "true",
    birthday_frame_v2_enabled: "true",
    open_settings_app_icon: "true",
    badge_enabled: "true",
    beta_features: "true",
    enable_widget_frame_event: "true",
    holiday_widget_frame_enabled: "true",
    holiday_widget_frames_enabled: "true",
    ios_widget_frame_event_enabled: "true",
    widget_frame_enabled: "true",
    widget_frame_event_enabled: "true",
    dynamic_links_as_cloud_function: "true",
    moment_upload_queue_persistence_v2: "true",
    use_custom_invite_link_interstitial: "true"
});

Object.assign(obj.entries, {
    live_activities_enabled: "true",
    username_search_enabled: "true",
    usernames_enabled: "true",
    group_creation_enabled: "true",
    contact_invites_enabled: "true",
    enable_friend_suggestions: "true"
});

try {
    var liveCfg = JSON.parse(obj.entries.live_photos || "{}");

    if (liveCfg && typeof liveCfg === "object" && !Array.isArray(liveCfg)) {
        Object.assign(liveCfg, {
            video: true,
        });

        obj.entries.live_photos = JSON.stringify(liveCfg);
    }
} catch (e) {}

Object.assign(obj.entries, {
    workout_caption_enabled: "true",
    steps_caption_enabled: "true",
    camera_rear_photo_framing_fix_enabled: "true",
    camera_roll_video_trimming_enabled: "true",
    caption_interaction_tips_enabled: "true",
    friend_suggestion_impressions_enabled: "true",
    friend_suggestions_v2: "true",
    history_activity_long_press_replay_enabled: "true",
    history_activity_reaction_preview_enabled: "true",
    history_undo_send_enabled: "true",
    animations_enabled: "true",
    suggestion_v2_enabled: "true",
    memory_share_enabled: "true",
    review_caption_location_enabled: "true",

    camera_pause_when_offscreen_enabled: "true",
    profile_gold_banner_features_enabled: "true",
});

Object.assign(obj.entries, {
    camera_styles_enabled: "true",
    history_friend_card_enabled: "true",
    history_friend_card_ui_variant: "grid",
    rollcall_feed_suggestions_variant: "grid",
    use_remote_invite_link_display_style: "true",

    friend_grid_config: JSON.stringify({
        presentation_mode: "always",
        add_friend_sheet_config: {
            presentation_mode: "contacts_enabled",
            suggestions: true,
            subtitle_types: ["already_on_locket", "common_friends_count", "recently_joined"]
        }
    }),
    history_friend_card_display_config: JSON.stringify({
        id: "new_shuffled_friend_shuffled_new_default",
        invite_link_display_style: 0,
        options: ["use_remote_invite_link_display_style", "use_invite_button_text_for_invite_suggestions"],
        weights: { new_users_shuffle_friends: 0.4, shuffle_friend_suggestions: 0.3, new_users: 0.3 }
    }),
    rollcall_friend_card_display_config: JSON.stringify({
        weights: { new_users_shuffle_friends: 0.2, shuffle_friend_suggestions: 0.2, new_users: 0.1, smart_invite_suggestions: 0.5 }
    }),
    history_friend_card_slot_config: JSON.stringify({
        uid: "friend_card",
        show_first_probability: 1,
        first_slot_position: 4,
        appearance_probability: 1,
        interval: 8
    }),


    friend_suggestion_ranking_experiment:
        obj.entries.friend_suggestion_ranking_experiment ||
        JSON.stringify({ arm: "control" })
});    

    // ===== PHOTOBOOTH =====
    // Chỉ cần sửa 2 chỗ: MY_BASE (nơi lưu ảnh) và danh sách MY_FRAMES.
    // Mỗi khung cần 2 file đặt cùng một chỗ (không cần thư mục):
    //   MY_BASE/<id>.png        (khung 1080x1080, ô trong suốt)
    //   MY_BASE/<id>_icon.png   (icon 256x256)
    try {
        var MY_BASE = "https://api.locketcamera.com/assets";
        var MY_FRAMES = [
            { id: "my_uneti_70", vi: "Khung kỉ niệm 70 năm UNETI", en: "UNETI 70th Anniversary Frame", c1: "#005BC5", c2: "#FFD700" },
            { id: "my_campha_02", ptb: 1, vi: "Cẩm Phả - Quảng Ninh", en: "Cam Pha - Quang Ninh", c1: "#063779", c2: "#16B5F5" },
            { id: "my_apple_01", ptb: 1, vi: "Khung 2 Apple Twins", en: "Apple Twins 2-Cell", c1: "#E53935", c2: "#7CB342" },
            { id: "my_molang_01", ptb: 1, vi: "Molang Vỏ Sò", en: "Molang Seashell", c1: "#F7A6AE", c2: "#FFE3E6" },
            { id: "my_yichae_01", ptb: 1, vi: "Yichae Neon", en: "Yichae Neon", c1: "#16C4FA", c2: "#12161D" },
            { id: "my_hedgehog_01", vi: "Nhím Dâu Tây", en: "Strawberry Hedgehog", c1: "#F49093", c2: "#FFEACD" },
            { id: "my_sena_01", ptb: 1, vi: "Our Little Sena", en: "Our Little Sena", c1: "#FFA5C5", c2: "#87CBFF" },
            { id: "my_purin_01", vi: "Thỏ Pudding", en: "Pudding Bunnies", c1: "#F19BC0", c2: "#FFE594" },
            { id: "my_angel_devil_01", vi: "Thiên Thần & Ác Quỷ", en: "Angel & Devil", c1: "#FD9BCA", c2: "#A59BD8" },
            { id: "my_cute_star_01", vi: "Thỏ Sao Xanh", en: "Mint Star Bunny", c1: "#A7DC95", c2: "#FF90BA" },
            { id: "my_mochi_01", vi: "Mochi Hồng", en: "Pink Mochi", c1: "#FFB6CC", c2: "#FFE1B3" },
            { id: "my_momoland_01", ptb: 1, vi: "Momoland", en: "Momoland", c1: "#66C4FD", c2: "#FA4251" },
            { id: "my_renjun_01", ptb: 1, vi: "Renjun • Hoàng Tử Sao", en: "Renjun • The Star Prince", c1: "#142E72", c2: "#FCD867" },
            { id: "my_asahi_01", ptb: 1, vi: "Happy Asahi Day", en: "Happy Asahi Day", c1: "#F4B1CD", c2: "#292535" },
            { id: "my_tolo_01", ptb: 1, vi: "TOLO Pastel", en: "TOLO Pastel", c1: "#F8BEDA", c2: "#B8E2DC" },
            { id: "my_bap_13", ptb: 1, vi: "B.A.P • 13 năm", en: "B.A.P • 13 Years", c1: "#F7A9B9", c2: "#9BD293" },
            { id: "my_hwiyoung_01", ptb: 1, vi: "Hwi Young", en: "Hwi Young", c1: "#EC78AD", c2: "#232026" },
            { id: "my_haoday_01", ptb: 1, vi: "Hao Day", en: "Hao Day", c1: "#FFE894", c2: "#FA88A0" },
            { id: "my_harufilm_02", ptb: 1, vi: "Haru Film Xanh", en: "Haru Film Blue", c1: "#ACC6EE", c2: "#FFDE74" },
            { id: "my_shinchan_01", ptb: 1, vi: "Shin – Cậu bé bút chì", en: "Shinchan Diary", c1: "#FFCE56", c2: "#EF5453" },
            { id: "my_haesun_02", ptb: 1, vi: "Haesun Day", en: "Haesun Day", c1: "#B7F577", c2: "#52C44C" },
            { id: "my_bunbun_01", ptb: 1, vi: "Bunbun Mây", en: "Bunbun Clouds", c1: "#424147", c2: "#CADDDC" },
            { id: "my_lidi_01", ptb: 1, vi: "Lidi Chấm Bi", en: "Lidi Dots", c1: "#4B2823", c2: "#EED8BC" },
            { id: "my_218boys_01", ptb: 1, vi: "218 Boys", en: "218 Boys", c1: "#8FB3DA", c2: "#FFE076" },
            { id: "my_berry_01", ptb: 1, vi: "Thỏ Berry", en: "Berry Bunny", c1: "#F6AEC9", c2: "#FDE3EC" },
            { id: "my_dog_bakery", ptb: 1, vi: "Tiệm Bánh Cún Con", en: "Dog Bakery", c1: "#F5D982", c2: "#FFF1C4" },
            { id: "my_molang_pool_01", ptb: 1, vi: "Molang Hồ Bơi", en: "Molang Pool", c1: "#00B7EA", c2: "#FF98AB" },
            { id: "my_harufilm_01", ptb: 1, vi: "Haru Film", en: "Haru Film", c1: "#171217", c2: "#B4D3F3" },
            { id: "my_molang_summer_01", ptb: 1, vi: "Hello Summer", en: "Hello Summer", c1: "#FFD44E", c2: "#659D3A" },
            { id: "my_oermore_01", ptb: 1, vi: "Oermore × Photoism", en: "Oermore × Photoism", c1: "#BD784A", c2: "#FFD061" },
            { id: "my_pinkstars_01", ptb: 1, vi: "Sao Hồng", en: "Pink Stars", c1: "#FA9AB2", c2: "#FFF0BF" },
            { id: "my_quack_01", ptb: 1, vi: "Vịt Quack", en: "Quack", c1: "#1489EE", c2: "#B0CD21" },
            { id: "my_sontung_01", vi: "Chụp với Sơn Tùng M-TP", en: "Taking a photo with Son Tung M-TP", c1: "#8AA0B8", c2: "#6B7A92" },   
            { id: "my_chuthe_01", vi: "Chụp với Go Yoon-jung", en: "Taking a photo with Go Yoon-jung", c1: "#5B1030", c2: "#C25BD6" },
            { id: "my_4o_01", ptb: 1, vi: "Khung 4 Ô Hồng", en: "Pink 4-Cell", c1: "#FF6FA5", c2: "#FFD1E3" },
            { id: "my_hk_02", ptb: 1, vi: "Khung 4 Ô Hello Kitty", en: "Hello Kitty 4-Cell", c1: "#FF70A6", c2: "#FFD6E8" },
            { id: "my_hk_01", vi: "Polaroid Hồng", en: "Pink Polaroid", c1: "#FF8FB5", c2: "#FFD6E4" }
            // thêm khung mới: { id: "my_4o_02", vi: "...", en: "...", c1: "#hex", c2: "#hex" },
        ];
        var MY_VER = 2;   // tăng số này (3, 4...) khi đổi ảnh để app tải lại, tránh dùng bản cũ trong bộ nhớ đệm
        // Tách 2 mục: Photobooth (khung từ 2 ô trở lên, ptb: 1) và Khung ảnh (chụp 1 bức). Khung nhiều ô mới: thêm ptb: 1 (và khai báo MULTI trong Locket_PB_Own.js).
        var SEC_PTB_VI = "Photobooth", SEC_PTB_EN = "Photobooth";
        var SEC_VI = "Khung ảnh (beta)", SEC_EN = "Photo frames (beta)";

        var cfgM = JSON.parse(obj.entries.camera_filter_config || "{}");
        cfgM.remote_filters = cfgM.remote_filters || [];
        cfgM.picker_filters = cfgM.picker_filters || [];
        cfgM.sheet_filters = cfgM.sheet_filters || [];
        var ids = [], idsPtb = [];
        MY_FRAMES.forEach(function (m) {
            var img = MY_BASE + "/frames/" + m.id + ".png?v=" + MY_VER;
            var ico = MY_BASE + "/filters/" + m.id + "_icon.png?v=" + MY_VER;
            var entry = {
                uid: m.id, id: m.id, name: m.vi, title: { en: m.en, vi: m.vi },
                category: m.ptb ? SEC_PTB_VI : SEC_VI, prompt: m.en, style: "cutout", overlay: true,
                imageUrl: img, iconUrl: ico, overlayImageUrl: img, overlayImageURL: img,
                tintColor: m.c2, colors: [m.c1, m.c2], captureButtonColors: [m.c1, m.c2],
                icon: { url: ico, iconUrl: ico, remoteImage: ico, sfSymbol: "heart.fill", symbol: "heart.fill", emoji: "" },
                outputUrl: null, badge: "NEW", is_ai: false,
                filterType: "cutout", type: "normal", filter_type: "normal",
                is_photobooth: false, photobooth_template_id: null, productUrl: null,
                textColor: "#FFFFFF", referenceImages: [], scale: 100, offset_x: 0, offset_y: 0
            };
            cfgM.remote_filters = cfgM.remote_filters.filter(function (f) { return f.uid !== m.id; });
            cfgM.remote_filters.push(entry);
            if (cfgM.picker_filters.indexOf(m.id) < 0) cfgM.picker_filters.push(m.id);
            (m.ptb ? idsPtb : ids).push(m.id);
        });
        // thứ tự hiện: Photobooth trước, rồi Khung ảnh
        if (ids.length) cfgM.sheet_filters.unshift({ title: { en: SEC_EN, vi: SEC_VI }, filter_ids: ids, filterIds: ids });
        if (idsPtb.length) cfgM.sheet_filters.unshift({ title: { en: SEC_PTB_EN, vi: SEC_PTB_VI }, filter_ids: idsPtb, filterIds: idsPtb });

        // ===== Dune: Arrakis Glow (lấy từ celebrity_camera_filter_config) =====
        cfgM.remote_filters = cfgM.remote_filters.filter(function (f) { return f.uid !== "dune"; });
        cfgM.remote_filters.push({
            uid: "dune", name: "Arrakis Glow", prompt: "backend", style: "cutout",
            colors: ["#662F00"],
            icon: { url: "https://storage.googleapis.com/locket-public/camera_filters/icons/Arrakis_Glow_Look_icon.png" },
            overlay: true,
            overlay_image_url: "https://storage.googleapis.com/locket-public/camera_filters/icons/post_capture_dune_look_icon.png"
        });
        if (cfgM.picker_filters.indexOf("dune") < 0) cfgM.picker_filters.unshift("dune");
        cfgM.sheet_filters = cfgM.sheet_filters.filter(function (g) { return !(g.filter_ids && g.filter_ids.length === 1 && g.filter_ids[0] === "dune"); });
        cfgM.sheet_filters.unshift({ title: { en: "Dune", vi: "Dune" }, filter_ids: ["dune"] });
        cfgM.promo = { uid: "dune", title: { en: "Try Arrakis Glow", vi: "Thử Arrakis Glow" } };

        // Việt hoá tên mục bộ lọc có sẵn (song ngữ en + vi)
        var VI_SEC = { "Goofy": "Hài hước", "Looks": "Diện mạo", "Celebrate": "Ăn mừng", "Cute": "Dễ thương", "Costumes": "Hóa trang", "Holidays": "Ngày lễ", "Add a Look": "Thêm kiểu mới" };
        cfgM.sheet_filters.forEach(function (g) {
            if (g.title && g.title.en && VI_SEC[g.title.en] && !g.title.vi) g.title.vi = VI_SEC[g.title.en];
        });
        if (cfgM.promo && cfgM.promo.title && cfgM.promo.title.en && VI_SEC[cfgM.promo.title.en] && !cfgM.promo.title.vi) cfgM.promo.title.vi = VI_SEC[cfgM.promo.title.en];

        obj.entries.camera_filter_config = JSON.stringify(cfgM);
    } catch (e) {}
}

try {
    var sections = JSON.parse(obj.entries.overlay_items || "[]");

    sections = sections.filter(s => s.section !== "⏳ Countdown");

    sections.unshift({
        section: "⏳ Countdown",
        items: [{
            overlay_id: "caption:countdown_2027",
            source: "remote",
            caption: {
                type: "campaign_countdown",
                payload: {
                    title: "Chào năm mới 2027",
                    target_at: 1798736400,
                    appearance: {
                        font: "rounded",
                        digit_color: "#FFFFFF",
                        title_color: "#FFFFFF"
                    }
                },
                background: {
                    colors: ["#141E30", "#243B55"]
                },
                text_color: "#FFFFFF"
            }
        }]
    });

    obj.entries.overlay_items = JSON.stringify(sections);
} catch (e) {
    console.log("Countdown error: " + e);
}

// ===== Dune: Part Three (dữ liệu lấy từ bài đăng thật qua postMomentV2) =====
try {
    var DUNE_BASE = "https://public.locketcamera.com/locket-public/overlays/dune/";
    var duneTrailer = {
        id: "dune-part-three",
        movie_title: "Dune: Part Three",
        poster: { url: DUNE_BASE + "sheet_poster_v1.jpg", width: 720, height: 1080 },
        thumbnail: { url: DUNE_BASE + "poster_thumbnail_v1.png", width: 96, height: 144 },
        video: { url: DUNE_BASE + "trailer_v2.mp4" },
        preview_crop: { top: 0.09375, bottom: 0.09375 },
        action: { label: "Get Tickets", url: "https://www.dunemovie.com" },
        theme: { font: "dot_matrix", button_color: "#F4E384", button_text_color: "#000000" },
        countdown: {
            title: "Dune Release",
            target_at: 1797552000, // 18/12/2026 07:00 giờ VN
            appearance: { title_color: "#FFFFFF", digit_color: "#F4E384", glow: true, font: "dot_matrix", title_glow_color: "#FFEC9F" }
        }
    };
    var PROPHECY = ["pov: the chosen one", "sandworm on main", "Arrakis", "my close personal friend paul atreidis", "as written...",
        "sent with the voice", "lowkey lisan al gaib", "Muad\u2019dib Mood", "bene gesserit APPROVED", "DUNE not disturb", "fremen aura"];
    var secDune = JSON.parse(obj.entries.overlay_items || "[]");
    secDune = secDune.filter(function (x) { return x.section !== "Dune: Part Three"; });
    secDune.unshift({
        section: "Dune: Part Three",
        items: [
            {   // countdown: lấy nguyên từ bài đăng thật
                overlay_id: "caption:dune_premiere",
                source: "remote",
                alt_text: "Dune Release \u00b7 December 18, 2026 00:00 UTC",
                caption: {
                    type: "campaign_countdown",
                    payload: { countdown: duneTrailer.countdown, trailer: duneTrailer },
                    background: { image: { type: "image", data: DUNE_BASE + "countdown_background_v1.png", source: "url" }, colors: ["#000000"] },
                    icon: { type: "image", data: DUNE_BASE + "poster_thumbnail_v1.png", source: "url" },
                    text_color: "#FFFFFF",
                    max_lines: 1,
                    text: "Dune Release \u00b7 December 18, 2026 00:00 UTC"
                }
            },
            {   // countdown bản cũ (dựng theo logo, giữ lại)
                overlay_id: "caption:dune_release",
                source: "remote",
                caption: {
                    type: "campaign_countdown",
                    payload: { countdown: duneTrailer.countdown, trailer: duneTrailer },
                    background: { colors: ["#000000"] },
                    text_color: "#FFFFFF"
                }
            },
            {   // logo: lấy nguyên từ bài đăng thật
                overlay_id: "caption:dune_logo",
                source: "remote",
                alt_text: "Dune: Part Three",
                caption: {
                    type: "campaign_artwork",
                    background: { colors: ["#000000"] },
                    payload: { trailer: duneTrailer, asset: { url: DUNE_BASE + "logo_v1.png", width: 474, height: 123 } },
                    text_color: "#FFFFFF",
                    max_lines: 1,
                    text: "Dune: Part Three"
                }
            },
            {   // Your Prophecy: phrase bank (nhãn "Your Prophecy", chạm ra câu ngẫu nhiên trong payload.choices)
                overlay_id: "caption:dune_prophecy",
                source: "remote",
                alt_text: "Your Prophecy",
                caption: {
                    type: "campaign_phrase_bank",
                    text: "Your Prophecy",
                    text_color: "#FFFFFF",
                    max_lines: 1,
                    background: { image: { type: "image", data: DUNE_BASE + "prophecy_background_v1.png", source: "url" }, colors: ["#000000"] },
                    payload: { choices: PROPHECY.map(function (t) { return { en: t, vi: t, vn: t }; }), trailer: duneTrailer }
                }
            }
        ]
    });
    obj.entries.overlay_items = JSON.stringify(secDune);
} catch (e) {
    console.log("Dune caption error: " + e);
}

try {
    obj.entries.locket_count_caption = "true";
    obj.entries.locket_count_caption_enabled = "true";

    var sections = JSON.parse(obj.entries.overlay_items || "[]");

    sections.forEach(function(s) {
        s.items = (s.items || []).filter(function(i) {
            return i.overlay_id !== "caption:locket_count";
        });
    });

    var decorative = sections.find(function(s) {
        return /decorative/i.test(s.section || "");
    });

    if (!decorative) {
        decorative = { section: "Decorative", items: [] };
        sections.push(decorative);
    }

    // Dữ liệu thật của caption (lấy từ bài đăng): nền vàng, icon suit.heart.fill, chữ là số khoảnh khắc.
    // LOCKET_COUNT_TEXT: để "" thì app tự tính số thật; điền số (vd "9999") để hiện số tuỳ ý.
    var LOCKET_COUNT_TEXT = "";
    var lcCaption = {
        type: "locket_count",
        background: { colors: ["#FFD25F", "#EAA900"] },
        icon: { type: "sf_symbol", data: "suit.heart.fill", color: "#00000099" },
        text_color: "#00000099",
        max_lines: 1
    };
    if (LOCKET_COUNT_TEXT) lcCaption.text = String(LOCKET_COUNT_TEXT);
    decorative.items.unshift({
        overlay_id: "caption:locket_count",
        source: "local",
        caption: lcCaption,
        sort_order: 11
    });

    // Nút "Số khoảnh khắc" tĩnh trong General (hiện chắc chắn trong bảng chọn, số lấy từ LOCKET_COUNT_STATIC)
    var LOCKET_COUNT_STATIC = "1012";
    var gen0 = sections.find(function (x) { return /general/i.test(x.section || ""); });
    if (gen0) {
        gen0.items = (gen0.items || []).filter(function (i) { return i.overlay_id !== "caption:moment_count"; });
        gen0.items.splice(1, 0, {
            overlay_id: "caption:moment_count",
            source: "remote",
            alt_text: LOCKET_COUNT_STATIC,
            caption: {
                background: { colors: ["#FFD25F", "#EAA900"] },
                icon: { type: "sf_symbol", data: "suit.heart.fill", color: "#00000099" },
                max_lines: 1,
                text: LOCKET_COUNT_STATIC,
                text_color: "#00000099"
            }
        });
    }
    obj.entries.overlay_items = JSON.stringify(sections);
} catch (e) {
    console.log("Locket Count error: " + e);
}

try {
    var e7 = obj.entries;

    e7.steps_caption_enabled = "true";
    e7.workout_caption_enabled = "true";

    var groups7 = JSON.parse(e7.overlay_items || "[]");

    var general7 = groups7.find(function(g) {
        return /general/i.test(g.section || "");
    });

    if (!general7) {
        general7 = {section: "General", items: []};
        groups7.unshift(general7);
    }

    function addCaption7(id, type) {
        var exists = groups7.some(function(g) {
            return (g.items || []).some(function(i) {
                return i.overlay_id === id;
            });
        });

        if (!exists) {
            general7.items.push({
                overlay_id: id,
                source: "local",
                caption: {type: type}
            });
        }
    }

    // Caption Fitness
    addCaption7("caption:steps", "steps");
    addCaption7("caption:workout", "workout");

    // Caption native thử nghiệm
    addCaption7("caption:campaign_artwork", "campaign_artwork");
    addCaption7("caption:campaign_phrase_bank", "campaign_phrase_bank");
    addCaption7("caption:campaign_music", "campaign_music");
    addCaption7("caption:alt_text", "alt_text");
    addCaption7("caption:locket_count", "locket_count");

    // AI Prompt
    var prompts7 = [
        "Deadline dí tới nơi rồi 💻",
        "Đi trốn thôi nào ✈️",
        "Góc này bao đẹp 📸",
        "Chỉ muốn gặp cậu thôi 🌸",
        "Chill phết luôn á 🎧",
        "Bình yên là lúc này 🕊️",
        "Tâm trạng hôm nay: ổn 🫶"
    ];

    var oldPrompts7 = JSON.parse(
        e7.overlay_ai_caption_prompts || "[]"
    );

    e7.overlay_ai_caption_prompts = JSON.stringify(
        Array.from(new Set(oldPrompts7.concat(prompts7)))
    );

    // Quote Caption
    var quotes7 = [
        "Mọi chuyện rồi sẽ ổn 🌈",
        "Gửi chút bình yên cho cậu 🕊️",
        "Mùa đông có cậu ❄️",
        "Cảm ơn vì đã luôn cố gắng 💛"
    ];

    var oldQuotes7 = JSON.parse(
        e7.quote_caption_options || "[]"
    );

    e7.quote_caption_options = JSON.stringify(
        Array.from(new Set(oldQuotes7.concat(quotes7)))
    );

    // Scrapbook mô phỏng
    if (!general7.items.some(function(i) {
        return i.overlay_id === "caption:scrapbook_demo";
    })) {
        general7.items.push({
            overlay_id: "caption:scrapbook_demo",
            source: "remote",
            start_at: "2026-12-01T00:00:00",
            end_at: "2026-12-10T00:00:00",
            caption: {
                type: "static_content",
                text: "Một trang kỷ niệm",
                max_lines: 1,
                icon: {
                    type: "emoji",
                    data: "📖"
                },
                background: {
                    colors: ["#9B5F45", "#CC9677"]
                },
                text_color: "#FFFFFF"
            }
        });
    }

    var holiday7 = JSON.parse(
        e7.overlay_holiday_captions || "[]"
    );

    holiday7 = holiday7.filter(function(i) {
        return i.overlay_id !== "caption:christmas_v7";
    });

    holiday7.push({
        overlay_id: "caption:christmas_v7",
        source: "remote",
        start_at: "2026-12-01T00:00:00",
        end_at: "2026-12-10T00:00:00",
        caption: {
            type: "static_content",
            text: "Giáng sinh an lành",
            max_lines: 1,
            icon: {
                type: "emoji",
                data: "🎄"
            },
            background: {
                colors: ["#E53935", "#165B33"]
            },
            text_color: "#FFFFFF"
        }
    });

    e7.overlay_holiday_captions = JSON.stringify(holiday7);
    e7.overlay_items = JSON.stringify(groups7);

    console.log("V7 CAPTION: SUCCESS");

} catch (err) {
    console.log("V7 CAPTION ERROR: " + err);
}

try {
    Object.assign(obj.entries, {
        camera_multitasking_access_enabled: "true",
        camera_try_again_button_enabled: "true",
        pip_widget_setup: "go_home_cta",

        overlay_button_config: JSON.stringify({
            animation_style: 3,
            border_style: "sparkles",
            randomize_icons: true
        })
    });

    console.log("V8 FEATURE: SUCCESS");

} catch (e) {
    console.log("V8 FEATURE ERROR: " + e);
}

try {
    obj.entries.shop_filter_config = JSON.stringify({
        showShopButton: true,
        filters: [
            {
                id: "fashion_test",
                title: "Fashion",
                filters: [
                    {
                        id: "shirt_test",
                        name: "White Shirt",
                        primaryImageUrl: "https://placehold.co/600x600/png",
                        productType: "shirt",
                        aspectRatio: "square",
                        tintColor: "FFFFFF",
                        captureButtonColors: [
                            "FFFFFF",
                            "DDDDDD"
                        ]
                    }
                ]
            }
        ]
    });

    obj.entries.camera_viewfinder_shop_button_hidden = "false";

} catch(e) {
    console.log("SHOP V11 ERROR: " + e);
}
    
try {
    var shop = JSON.parse(
        obj.entries.shop_filter_config || "{}"
    );

    console.log("SHOP ENABLED: " + shop.showShopButton);
    console.log("SHOP SECTIONS: " + (shop.filters || []).length);
    console.log("SHOP CONFIG: " + JSON.stringify(shop));
} catch(e) {
    console.log("SHOP ERROR: " + e);
}


obj.entries.camera_viewfinder_controls = "true";

var s = JSON.parse(obj.entries.shop_filter_config);

    
try {
    var e12 = obj.entries;

var scrapbook = {};

try {
    scrapbook = JSON.parse(
        e12.group_scrapbook_config || "{}"
    ) || {};
} catch (err) {
    scrapbook = {};
}

Object.assign(scrapbook, {
    enabled: true,
    locked_state_enabled: false,
    moment_limit: 99,
    photos_button_enabled: true,
    default_layout: scrapbook.default_layout || "grid",
    isDeviceTiltEnabled: true,
    is_device_tilt_enabled: true,
    parallaxPercentage: scrapbook.parallaxPercentage || 0.5,
    parallax_percentage: scrapbook.parallax_percentage || 0.5,
    lockedStateEnabled: false,
    momentLimit: 99,
    photosButtonEnabled: true,
    defaultLayout: scrapbook.default_layout || "grid"
});

e12.group_scrapbook_get_movie = "true";

e12.groups_enabled = "true";
e12.group_scrapbook_config = JSON.stringify(scrapbook);

var ranking = {};

try {
    ranking = JSON.parse(
        e12.recipient_ranking_config || "{}"
    ) || {};
} catch (err) {
    ranking = {};
}

ranking = Object.assign({
    sendEventWeight: 1.0,
    sendHalfLifeDays: 7.0,
    sendScale: 1.0,
    receivedScale: 1.0,
    recentSendBoost: {
        windowDays: 2.0,
        multiplier: 1.25
    }
}, ranking);

e12.recipient_ranking_config = JSON.stringify(ranking);

console.log("[Scrapbook] " + e12.group_scrapbook_config);
console.log("[Ranking] " + e12.recipient_ranking_config);


    var live = JSON.parse(e12.live_photos || "{}");

    Object.assign(live, {
        capture: true,
        viewing: true,
        catch_up: true,
        widget_playback: true,
        widget_looping_mode: "unseen"
    });

    e12.live_photos = JSON.stringify(live);
    e12.live_photos_capture_enabled = "true";
    e12.live_photos_viewing_enabled = "true";

    // Rewind 2026
    e12.calendar_rewind_enabled = "true";
    e12.time_travel_rewind_v2_enabled = "true";

    e12.widget_rewind_event = JSON.stringify({
        uid: "rewind_year_2026_v2",
        override_monthly_schedule: "2026-12",
        start_at: "2026-12-12T00:00:00",
        end_at: "2027-01-09T23:59:59",
        prefetch_moments: false,
        playback_config: {
            title: "2026 Rewind",
            sticker_text: "Tổng kết 2026",
            absolute_start_date: "2025-12-31T17:00:00Z",
            absolute_end_date: new Date().toISOString(),
            moment_count: 120,
            prompt_save: true,
            prompt_share_options: true,
            outro: true,
            countdown: true,
            campaign: "rewind_year_2026_v2"
        },
        widget_config: {
            title: "2026 Rewind"
        }
    });


} catch(e) {
    console.log("V12 ERROR: " + e);
}

obj.entries.feature_discovery_popup_config = JSON.stringify({
    campaign: "photobooth_custom_v13",
    tag: "BETA",
    tag_gradient: true,
    title: "Photobooth & Khung ảnh",
    feature_set: [
        {
            title: "Khung ảnh Photobooth",
            body: "Khám phá bộ khung ảnh tùy chỉnh!",
            image_url: "https://hachlo.github.io/photobooth/filters/my_hk_02_icon.png"
        }
    ],
    start_at: "2026-12-12T00:00:00",
    end_at: "2027-01-31T23:59:59",
    use_local_time_zone: true,
    layout_mode: "compact"
});

obj.entries.daily_reminder_config = JSON.stringify({
    items: [
        {
            day: 1,
            hour: 19,
            title_string: {
                en: "Đến giờ chụp Locket 💛",
                vi: "Đến giờ chụp Locket 💛"
            },
            body_string: {
                en: "Gửi một chút niềm vui cho bạn bè!",
                vi: "Gửi một chút niềm vui cho bạn bè!"
            },
            body_string_plural: {
                en: "Gửi ảnh cho bạn bè nào!",
                vi: "Gửi ảnh cho bạn bè nào!"
            },
            streak_body_string: {
                en: "Đừng quên chuỗi 🔥#streak#",
                vi: "Đừng quên chuỗi 🔥#streak#"
            }
        }
    ],
    is_time_sensitive: true
});

obj.entries.camera_filter_discard_config = JSON.stringify({
    confirmationPromptEnabled: true,
    feedbackPromptEnabled: true,
    feedbackPromptPercent: 100,
    feedbackPromptOptions: [
        {uid: "bad_result", title: "Ảnh chưa đẹp"},
        {uid: "wrong_style", title: "Sai phong cách"},
        {uid: "slow", title: "Xử lý quá lâu"},
        {uid: "other", title: "Lý do khác"}
    ]
});


if (obj && obj.entries) {
    try {
        var e17 = obj.entries;

        function readConfigV17(key) {
            try {
                var v = e17[key];
                if (typeof v === "string") {
                    v = JSON.parse(v);
                }
                return v && typeof v === "object"
                    && !Array.isArray(v) ? v : {};
            } catch (err) {
                return {};
            }
        }

        var contest17 = {
            uid: "local_contest_demo",
            date: "December 2026",
            title: "Locket Video Demo",
            subtitle: "Local UI Test",
            subtitleBoldedWords: [],
            promptTitle: "Create a video",
            promptDescription: "Local interface preview",
            promptDescriptionBoldedWords: [],
            hashtag: "#LocketDemo",
            featuredVideos: [],
            entriesUrl: "https://example.com",
            bannerHeader: "LOCAL DEMO",
            bannerHeaderIconName: "video",
            bannerTitle: "Video Contest",
            bannerSubtitle: "Unofficial UI test",
            bannerBackgroundStyle: "fill",
            officialRules: "Local demo only. Not an official contest.",
            officialRulesUrl: "https://example.com",
            officialRulesBoldedWords: [],
            winnerVideos: [],
            createButtonTitle: "Preview",
            createUrl: "https://example.com",
            promptCopyHashtagOnCreate: false
        };

        if (!e17.video_contest_config ||
            e17.video_contest_config === "null") {
            e17.video_contest_config =
                JSON.stringify(contest17);
        }

        e17.recipient_picker_add_friend_mode =
            "always_enabled";

        e17.rollcall_picker_config = JSON.stringify(
            Object.assign(
                readConfigV17("rollcall_picker_config"),
                {
                    fetchLimit: 100,
                    ignoreTimeRange: true,
                    liveActivityStartShortcut: true,
                    noFilter: true
                }
            )
        );

        e17.smart_friend_suggestions = "1";

        var groupInvite17 = Object.assign({
            variant: 1002,
            body: {
                en: "Join our group on Locket!",
                vi: "Tham gia nhóm Locket cùng mình!"
            },
            title: {
                en: "Join our group",
                vi: "Tham gia nhóm"
            },
            description: {
                en: "Share memories with friends",
                vi: "Chia sẻ kỷ niệm cùng bạn bè"
            },
            image: {
                en: "en"
            },
            exclude_url_from_body: false,
            link_preview_variant: 2
        }, readConfigV17("group_invite_link_config"));

        e17.group_invite_link_config =
            JSON.stringify(groupInvite17);

        console.log("[V17] Native features injected");

        [
            "video_contest_config",
            "recipient_picker_add_friend_mode",
            "rollcall_picker_config",
            "smart_friend_suggestions",
            "group_invite_link_config"
        ].forEach(function(key) {
            console.log("[V17] " + key + ": " + e17[key]);
        });

    } catch (err) {
        console.log("[V17 Error] " + err.message);
    }
}


if (obj && obj.entries) {
    try {
        var e18 = obj.entries;

        // Rollcall History Popup - Local Test
        e18.rollcall_history_feature_popup_config =
            JSON.stringify({
                campaign: "rollcall_history_test_v18",
                title: "Rollcall History",
                description: "Xem lại những kỷ niệm cùng bạn bè!",
                tag: "NEW FEATURE",
                imageURL: null,
                start_at: "2026-01-01T00:00:00",
                end_at: "2099-12-31T23:59:59",
                use_local_time_zone: true
            });

        // Rollcall Banner V2
        e18.rollcall_banner_v2_config =
            JSON.stringify({
                activeTimeRange: null,
                longPressEnabled: true,
                addPostBadgeEnabled: true,
                autoPresentBanner: true
            });

        console.log("[V18] Rollcall History: " +
            e18.rollcall_history_feature_popup_config);

        console.log("[V18] Rollcall Banner: " +
            e18.rollcall_banner_v2_config);

    } catch (err) {
        console.log("[V18 Error] " + err.message);
    }
}

if (obj && obj.entries) {
    try {
        var e19 = obj.entries;

        e19.onboarding_contact_discovery_enabled = "true";
        e19.invite_suggestions_title = "Rủ hội bạn vào đây 👀";
        e19.invite_link_types = JSON.stringify([
            "Messenger", "InstagramDirectMessages", "InstagramStories", "Messages",
            "SnapchatMessages", "WhatsApp", "Telegram", "Line", "KakaoTalk", "Link"
        ]);
        e19.invite_link_use_share_extension_types = JSON.stringify([
            "InstagramDirectMessages", "SnapchatMessages", "Snapchat", "Messages",
            "WhatsApp", "Line", "Link", "Messenger", "KakaoTalk", "Telegram"
        ]);
        if (!e19.friend_suggestion_notification_config ||
            e19.friend_suggestion_notification_config === "null") {
            e19.friend_suggestion_notification_config = JSON.stringify({
                enabled: true
            });
        }

        console.log("[V19] invite/friend flags injected");
    } catch (err) {
        console.log("[V19 Error] " + err.message);
    }
}


if (obj && obj.entries) {
    try {
        var e20 = obj.entries;

        function readCfg20(key) {
            try { return JSON.parse(e20[key] || "{}") || {}; } catch (x) { return {}; }
        }

        // ===== Rewind 2026 =====
        var tpl20 = readCfg20("time_travel_rewind_v2_share_templates");
        var tplList = Array.isArray(tpl20.templates) ? tpl20.templates : [];
        ["rewind_2026_collage_1", "rewind_2026_collage_2", "rewind_2026_collage_3",
         "rewind_2026_collage_4", "rewind_2026_collage_5", "rewind_2026_collage_6"
        ].forEach(function (t) { if (tplList.indexOf(t) < 0) tplList.push(t); });
        tpl20.templates = tplList;
        tpl20.random_order = false;
        e20.time_travel_rewind_v2_share_templates = JSON.stringify(tpl20);

        var rw20 = readCfg20("widget_rewind_event");
        if (rw20.uid !== "rewind_year_2026_v2") {
            rw20 = {
                uid: "rewind_year_2026_v2",
                override_monthly_schedule: "2026-12",
                start_at: "2026-12-12T00:00:00",
                end_at: "2027-01-09T23:59:59",
                prefetch_moments: false,
                playback_config: {
                    title: "2026 Rewind",
                    sticker_text: "Tổng kết 2026",
                    absolute_start_date: "2025-12-31T17:00:00Z",
                    absolute_end_date: new Date().toISOString(),
                    moment_count: 120,
                    campaign: "rewind_year_2026_v2"
                },
                widget_config: { title: "2026 Rewind" }
            };
        }
        rw20.playback_config.campaign = "rewind_year_2026_v2";
        rw20.fetch_mode = "monthly_sample_2026";
        rw20.playback_config.style = "rewind_2026";
        rw20.playback_config.campaign_id = "rewind_year_2026_v2";
        rw20.playback_config.campaignId = "rewind_year_2026_v2";
        rw20.playback_config.title = "Locket Rewind 2026";
        rw20.playback_config.sticker_text = "Rewind 2026";
        rw20.widget_config = { title: "Rewind 2026" };
        rw20.banner_end_at = rw20.banner_end_at || rw20.end_at || "2027-01-31T23:59:59";
        rw20.duration_after_playback = 604800;
        rw20.playback_config = Object.assign(rw20.playback_config || {}, {
            rank_moments: true,
            tiktok_watermark: false,
            prompt_save: true,
            prompt_share_options: true,
            outro: true,
            countdown: true
        });
        e20.widget_rewind_event = JSON.stringify(rw20);
        e20.widget_rewind_event_enabled = "true";
        e20.calendarRewindEnabled = "true";

        // ===== Rollcall mới =====
        e20.rollcall_banner_v2_config = JSON.stringify({
            activeTimeRange: {
                startDay: "sunday", startTime: { hour: 0, minute: 0 },
                endDay: "saturday", endTime: { hour: 23, minute: 59 },
                timeZone: "Asia/Ho_Chi_Minh"
            },
            longPressEnabled: true,
            addPostBadgeEnabled: true,
            autoPresentBanner: true
        });
        e20.rollcall_picker_pinch_zoom_enabled = "true";
        e20.rollcall_picker_v2_enabled = "true";
        e20.rewind_2026_predictions = "{\"predictions\": {\"en\": [\"{topFriend} will give you advice in April… you should listen!\", \"Someone you and {topFriend} know will pleasantly surprise you.\", \"Someone you and {bottomFriend} both know will get famous.\", \"{topFriend} will have their big break.\", \"{bottomFriend} and you will go on an unexpected adventure.\", \"{topFriend} owes you a matcha.\", \"{topFriend} owes you a boba.\", \"This is your sign for you and {topFriend} to go on a shopping spree.\", \"You and {topFriend} will finally finish that show you started.\", \"{topFriend} will finally send over the photos they took of you.\", \"{topFriend} will get you into a new hobby.\", \"{topFriend} will teach you a new trick.\", \"{topFriend} owes you a latte.\", \"This is your sign for you and {bottomFriend} to have a movie night.\", \"{topFriend} will remember something you forgot you told them.\", \"{bottomFriend} will finally react to your Locket.\", \"You and {topFriend} will accidentally start a new inside joke.\", \"You and {topFriend} will finally get a cute photo together.\", \"This is your sign to get brunch with {bottomFriend}.\", \"You and {topFriend} will host something together this year.\", \"You and {topFriend} will go on a trip together.\", \"You’ll run into {bottomFriend} somewhere unexpected.\"], \"es\": [\"{topFriend} te dará un consejo en abril… ¡hazle caso!\", \"Alguien que tú y {topFriend} conocen te dará una grata sorpresa.\", \"Alguien que tú y {bottomFriend} conocen saltará a la fama.\", \"{topFriend} tendrá su gran oportunidad.\", \"{bottomFriend} y tú vivirán una aventura inesperada.\", \"{topFriend} te debe un matcha.\", \"{topFriend} te debe un té de burbujas.\", \"Tómalo como una señal para irte de compras con {topFriend}.\", \"{topFriend} y tú por fin terminarán la serie que empezaron.\", \"{topFriend} por fin te enviará las fotos que te tomó.\", \"{topFriend} hará que te aficiones a algo nuevo.\", \"{topFriend} te enseñará un truco nuevo.\", \"{topFriend} te debe un café latte.\", \"Esta es la señal que tú y {bottomFriend} esperaban para hacer una noche de películas.\", \"{topFriend} recordará algo que ni te acordabas de haberle contado.\", \"{bottomFriend} por fin reaccionará a tu Locket.\", \"Sin querer, tú y {topFriend} inventarán una nueva broma que solo ustedes entenderán.\", \"Tú y {topFriend} por fin se tomarán una foto bonita juntos.\", \"Esta es tu señal para ir a un brunch con {bottomFriend}.\", \"Este año, tú y {topFriend} organizarán algo juntos.\", \"Tú y {topFriend} se irán de viaje juntos.\", \"Te encontrarás con {bottomFriend} donde menos te lo esperas.\"], \"fr\": [\"{topFriend} va te donner un conseil en avril… écoute bien !\", \"Une connaissance que tu as en commun avec {topFriend} te réserve une belle surprise.\", \"Une connaissance que tu as en commun avec {bottomFriend} va devenir célèbre.\", \"{topFriend} va enfin avoir sa grande chance.\", \"{bottomFriend} et toi allez vivre une aventure inattendue.\", \"{topFriend} te doit un matcha.\", \"{topFriend} te doit un bubble tea.\", \"C’est le signe que tu attendais pour aller dévaliser les boutiques avec {topFriend}.\", \"Avec {topFriend}, tu vas enfin finir cette série que vous aviez commencée.\", \"{topFriend} va enfin t’envoyer les photos prises de toi.\", \"{topFriend} va te faire découvrir une nouvelle passion.\", \"{topFriend} va t’apprendre une nouvelle astuce.\", \"{topFriend} te doit un latte.\", \"C’est le signe qu’il vous fallait pour organiser une soirée ciné, à toi et à {bottomFriend}.\", \"{topFriend} se souviendra de quelque chose que tu avais oublié de lui avoir raconté.\", \"{bottomFriend} va enfin réagir à ton Locket.\", \"Avec {topFriend}, vous allez inventer sans le vouloir une nouvelle blague que vous seuls comprendrez.\", \"Avec {topFriend}, vous allez enfin avoir une jolie photo de vous deux.\", \"C’est le signe qu’il te fallait pour aller bruncher avec {bottomFriend}.\", \"Cette année, tu vas organiser quelque chose avec {topFriend}.\", \"Tu vas partir en voyage avec {topFriend}.\", \"Tu vas croiser {bottomFriend} là où tu t’y attends le moins.\"], \"id\": [\"{topFriend} akan memberimu saran di bulan April… dengarkan, ya!\", \"Seseorang yang kamu dan {topFriend} kenal akan memberimu kejutan menyenangkan.\", \"Seseorang yang kamu dan {bottomFriend} sama-sama kenal akan jadi terkenal.\", \"{topFriend} akan mendapat kesempatan besar.\", \"{bottomFriend} dan kamu akan menjalani petualangan tak terduga.\", \"{topFriend} masih harus mentraktirmu matcha.\", \"{topFriend} masih harus mentraktirmu boba.\", \"Ini tandanya kamu dan {topFriend} harus pergi belanja sepuasnya.\", \"Kamu dan {topFriend} akhirnya akan menamatkan serial yang kalian mulai tonton.\", \"{topFriend} akhirnya akan mengirim foto-fotomu yang diambilnya.\", \"{topFriend} akan membuatmu tertarik pada hobi baru.\", \"{topFriend} akan mengajarimu trik baru.\", \"{topFriend} masih utang satu latte ke kamu.\", \"Ini tandanya kamu dan {bottomFriend} harus bikin acara nonton film bareng.\", \"{topFriend} bakal ingat sesuatu yang kamu sendiri lupa pernah ceritakan.\", \"{bottomFriend} akhirnya bakal kasih reaksi ke Locket-mu.\", \"Tanpa sengaja, kamu dan {topFriend} bakal punya candaan baru yang cuma kalian berdua pahami.\", \"Kamu dan {topFriend} akhirnya bakal punya foto bareng yang gemas.\", \"Ini tandanya kamu harus ajak {bottomFriend} makan brunch.\", \"Tahun ini kamu dan {topFriend} bakal jadi tuan rumah sebuah acara bareng.\", \"Kamu dan {topFriend} bakal pergi liburan bareng.\", \"Kamu bakal ketemu {bottomFriend} di tempat yang nggak kamu sangka.\"], \"ja\": [\"4月に{topFriend}がアドバイスをくれるよ…聞いておいて！\", \"あなたと{topFriend}の共通の知り合いが、うれしいサプライズをくれるよ。\", \"あなたと{bottomFriend}の共通の知り合いが有名になるよ。\", \"{topFriend}に大きなチャンスが巡ってくるよ。\", \"{bottomFriend}とあなたは思いがけない冒険に出かけるよ。\", \"{topFriend}に抹茶を一杯おごってもらおう。\", \"{topFriend}にタピオカドリンクをおごってもらおう。\", \"これは{topFriend}と思いっきり買い物に行く合図だよ。\", \"{topFriend}と一緒に見始めたあのドラマ、ついに最後まで見るよ。\", \"{topFriend}が撮ってくれたあなたの写真が、ついに届くよ。\", \"{topFriend}が新しい趣味の楽しさを教えてくれるよ。\", \"{topFriend}が新しい裏技を教えてくれるよ。\", \"{topFriend}にラテを一杯おごってもらえるよ。\", \"今こそ{bottomFriend}と映画を観て過ごす夜を計画してみて。\", \"話したことすら忘れていたのに、{topFriend}はちゃんと覚えているよ。\", \"ついに{bottomFriend}があなたのLocketにリアクションしてくれるよ。\", \"{topFriend}と何気なく交わしたひと言が、ふたりだけの新しいお決まりのネタになるよ。\", \"{topFriend}と、ついにかわいいツーショットが撮れるよ。\", \"今こそ{bottomFriend}をブランチに誘ってみて。\", \"今年は{topFriend}と一緒に何かの集まりを開くことになるよ。\", \"{topFriend}と一緒に旅行に出かけるよ。\", \"思いがけない場所で{bottomFriend}にばったり会うよ。\"], \"ko\": [\"4월에 {topFriend} 님이 조언을 해 줄 거예요… 귀 기울여 보세요!\", \"당신과 {topFriend} 님이 함께 아는 사람이 기분 좋은 깜짝 선물을 안겨 줄 거예요.\", \"당신과 {bottomFriend} 님이 함께 아는 사람이 유명해질 거예요.\", \"{topFriend} 님에게 큰 기회가 찾아올 거예요.\", \"{bottomFriend} 님과 뜻밖의 모험을 떠나게 될 거예요.\", \"{topFriend} 님이 말차 한 잔 사 줄 차례예요.\", \"{topFriend} 님이 버블티 한 잔 사 줄 차례예요.\", \"{topFriend} 님과 신나게 쇼핑하러 가라는 신호예요.\", \"{topFriend} 님과 함께 보기 시작한 그 시리즈를 드디어 끝까지 보게 될 거예요.\", \"{topFriend} 님이 찍어 준 당신의 사진을 드디어 보내 줄 거예요.\", \"{topFriend} 님 덕분에 새로운 취미에 빠지게 될 거예요.\", \"{topFriend} 님이 새로운 요령을 알려 줄 거예요.\", \"{topFriend} 님이 라테 한 잔을 사 줄 차례예요.\", \"{bottomFriend} 님과 함께 영화 보는 밤을 계획해 보라는 신호예요.\", \"말해 줬다는 사실조차 잊고 있던 이야기를 {topFriend} 님은 기억하고 있을 거예요.\", \"{bottomFriend} 님이 드디어 내 Locket에 반응을 보낼 거예요.\", \"{topFriend} 님과 어쩌다 둘만 통하는 새 농담이 생길 거예요.\", \"{topFriend} 님과 드디어 귀여운 투샷을 건질 거예요.\", \"{bottomFriend} 님과 브런치를 먹으러 가 보라는 신호예요.\", \"올해는 {topFriend} 님과 함께 모임을 열게 될 거예요.\", \"{topFriend} 님과 함께 여행을 떠날 거예요.\", \"뜻밖의 장소에서 {bottomFriend} 님을 마주칠 거예요.\"], \"pt-BR\": [\"{topFriend} vai te dar um conselho em abril… vale a pena ouvir!\", \"Alguém que você e {topFriend} conhecem vai te surpreender de um jeito bom.\", \"Alguém que você e {bottomFriend} conhecem vai ganhar fama.\", \"{topFriend} vai ter a grande chance que esperava.\", \"{bottomFriend} e você vão viver uma aventura inesperada.\", \"{topFriend} te deve um matcha.\", \"{topFriend} te deve um bubble tea.\", \"Este é o sinal para você e {topFriend} caírem nas compras.\", \"Você e {topFriend} finalmente vão terminar aquela série que começaram.\", \"{topFriend} finalmente vai te mandar as fotos que tirou de você.\", \"{topFriend} vai te apresentar um novo hobby que você vai adorar.\", \"{topFriend} vai te ensinar um truque novo.\", \"{topFriend} te deve um latte.\", \"Esse é o sinal que faltava pra você e {bottomFriend} fazerem uma noite de cinema.\", \"{topFriend} vai lembrar de algo que você até esqueceu que tinha contado.\", \"{bottomFriend} finalmente vai reagir ao seu Locket.\", \"Você e {topFriend} vão inventar sem querer uma piada que só vocês entendem.\", \"Você e {topFriend} finalmente vão conseguir uma foto fofa de vocês dois.\", \"Esse é o sinal que faltava pra você chamar {bottomFriend} pra um brunch.\", \"Este ano, você e {topFriend} vão organizar alguma coisa juntos.\", \"Você e {topFriend} vão viajar juntos.\", \"Você vai encontrar {bottomFriend} onde menos espera.\"], \"vi\": [\"Tháng Tư này, {topFriend} sẽ cho bạn một lời khuyên… nhớ lắng nghe nhé!\", \"Một người mà bạn và {topFriend} quen sẽ mang đến cho bạn một bất ngờ thú vị.\", \"Một người mà cả bạn và {bottomFriend} đều quen sẽ trở nên nổi tiếng.\", \"Cơ hội lớn sẽ đến với {topFriend}.\", \"{bottomFriend} và bạn sẽ cùng bước vào một cuộc phiêu lưu bất ngờ.\", \"{topFriend} nợ bạn một ly matcha.\", \"{topFriend} nợ bạn một ly trà sữa trân châu.\", \"Đây là tín hiệu để bạn và {topFriend} rủ nhau đi mua sắm thỏa thích.\", \"Bạn và {topFriend} cuối cùng cũng sẽ xem hết bộ phim dài tập mà hai người đã bắt đầu xem cùng nhau.\", \"Cuối cùng {topFriend} cũng sẽ gửi cho bạn những bức ảnh đã chụp bạn.\", \"{topFriend} sẽ khiến bạn mê một sở thích mới.\", \"{topFriend} sẽ chỉ bạn một mẹo mới.\", \"{topFriend} nợ bạn một ly latte.\", \"Đây là dấu hiệu để bạn và {bottomFriend} dành một buổi tối xem phim cùng nhau.\", \"{topFriend} sẽ nhớ một chuyện mà chính bạn cũng quên mất là mình từng kể.\", \"Cuối cùng {bottomFriend} cũng sẽ react Locket của bạn.\", \"Bạn và {topFriend} sẽ vô tình nghĩ ra một câu đùa mới mà chỉ hai bạn mới hiểu.\", \"Cuối cùng bạn và {topFriend} cũng sẽ có một tấm ảnh chụp chung thật dễ thương.\", \"Đây là dấu hiệu để bạn rủ {bottomFriend} đi ăn trưa.\", \"Năm nay, bạn và {topFriend} sẽ cùng đứng ra tổ chức một buổi gặp mặt.\", \"Bạn và {topFriend} sẽ đi du lịch cùng nhau.\", \"Bạn sẽ tình cờ gặp {bottomFriend} ở một nơi không ngờ tới.\"]}}";
        e20.history_friend_card_source = "v2";
        // Key mới từ RemoteConfig server (12/2026): cờ số giữ nguyên giá trị server
        e20.flag_1 = "1"; e20.flag_8 = "1"; e20.flag_16 = "1"; e20.flag_20 = "1";
        e20.flag_21 = "1"; e20.flag_32 = "1"; e20.flag_38 = "1"; e20.flag_44 = "1";
        e20.flag_46 = "1"; e20.flag_47 = "1"; e20.flag_48 = "1";
        e20.android_flag_12 = "1";
        e20.map_prototype_enabled = "true";
        e20.rollcall_tag_friend_mode = "imessage";
        e20.rollcall_tag_reengagement = "true";
        e20.rollcall_video_max_duration_seconds = "60";
        e20.rollcall_tag_friend_sheet_config = JSON.stringify({
            enabled: true, suggestion_mode: "smart"
        });
        e20.rollcall_live_activity_config = JSON.stringify(Object.assign(
            readCfg20("rollcall_live_activity_config"),
            { empty_previews_by_default: false, unposted_dynamic_island_enabled: true }
        ));
        e20.rollcall_profile_memories_config = JSON.stringify(Object.assign(
            readCfg20("rollcall_profile_memories_config"),
            { reactions: true, sharePreviews: true, share_previews: true,
              historyRefreshTTLSeconds: 30 }
        ));
        e20.rollcall_badge_refresh_config = JSON.stringify({
            ttl: { sunday: 300, monday: 300, tuesday: 300, wednesday: 300,
                   thursday: 300, friday: 300, saturday: 300 },
            disabled_days: [],
            use_badge_fetch_mode: true
        });

        // ===== 2.77.0: caption cuộn lặp, gợi ý kết bạn gọn, thu hồi =====
        e20.overlay_carousel_scroll_loop_enabled = "true";
        e20.friends_sheet_suggestions_grid = "true";
        e20.chat_friend_suggestions_variant = "treatment";
        e20.first_share_friend_suggestions_variant = "carousel";
        e20.onboarding_friend_suggestions_v2 = "true";
        e20.unsendMessageEnabled = "true";
        e20.unsend_message_enabled = "true";

        // ===== Danh sách bạn bè: grid + đề xuất =====
        e20.history_friend_card_ui_variant = "grid";
        e20.rollcall_feed_suggestions_variant = "grid";
        e20.friends_sheet_suggestions_grid = "true";
        e20.friend_grid_config = JSON.stringify({
            presentation_mode: "always",
            add_friend_sheet_config: {
                presentation_mode: "contacts_enabled",
                suggestions: true,
                subtitle_types: ["already_on_locket", "common_friends_count", "recently_joined",
                                 "invite_them_to_join_hearts", "ghost_network_friends_on_locket"]
            }
        });
        // bật đề xuất kết bạn trong danh sách bạn bè
        e20.show_friend_suggestions_by_default = "true";
        e20.server_friend_suggestions = "true";
        e20.hide_server_friend_suggestions = "false";
        e20.pad_server_friend_suggestions = "true";
        e20.improved_friend_suggestions = "true";
        e20.friend_suggestions_v2 = "true";
        e20.emoji_friend_suggestions = "true";
        e20.smart_friend_suggestions = "1";
        e20.smart_suggestions_with_contact_permissions_v3 = "true";
        e20.common_friends_count_enabled = "true";
        e20.mutual_friends_count_enabled = "true";
        e20.friend_suggestions_count = "10";
        e20.invite_suggestions_count = "10";
        e20.friend_suggestion_impressions_enabled = "true";

    } catch (err) {
        console.log("[V20 Error] " + err.message);
    }
}

try { $persistentStore.write(String(Date.now()), "rc_last_modified"); } catch (eLm) {}
$done({ body: JSON.stringify(obj) });
}

