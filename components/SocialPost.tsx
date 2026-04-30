import { GlobalStyles } from "@/styles/globalStyles";
import { PostView } from "@/types/views/post";
import { getTimeDifference } from "@/utils/dateHelpers";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

/**
 * SocialPost Component
 * * A UI component that renders a user's social post, including user metadata,
 * content, and interaction buttons (likes and comments).
 * @param {PostView} post - The post object containing user info, content, and interaction counts.
 * @example
 * // Basic usage within a feed:
 * <SocialPost key={post.id} {...post} />
 * @returns {JSX.Element} A stylized card containing the social post information.
 */
export default function SocialPost(post: PostView) {
  const timeElapsed: string = getTimeDifference(post.createdAt);
  return (
    <View style={[GlobalStyles.contentContainer, styles.card]}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarText}>
              {post.userId[0].toUpperCase()}
            </Text>
          </View>
          <View>
            <Text style={styles.username}>{post.userName}</Text>
          </View>
        </View>
        <Text style={styles.time}>{timeElapsed}</Text>
      </View>

      <Text style={styles.content}>{post.content}</Text>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.interactionButton} activeOpacity={0.7}>
          <Ionicons name="heart" size={18} color="#FF3B30" />
          <Text style={styles.interactionText}>{post.likes}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.interactionButton} activeOpacity={0.7}>
          <Ionicons name="chatbubble-outline" size={17} color="#888" />
          <Text style={styles.interactionText}>Comment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#222",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#333",
  },
  avatarText: {
    color: "#FF3B30",
    fontWeight: "bold",
    fontSize: 14,
  },
  username: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
  actionText: {
    color: "#666",
    fontSize: 12,
    marginTop: 1,
  },
  time: {
    color: "#444",
    fontSize: 11,
  },
  content: {
    color: "#ddd",
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a",
  },
  interactionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 25,
  },
  interactionText: {
    color: "#888",
    marginLeft: 6,
    fontSize: 13,
    fontWeight: "500",
  },
});
