import { NativeModules } from 'react-native'

export type PermissionType = 'Authorized' | 'Denied' | 'Restricted' | 'Undetermined'
interface PermissionsTools {
  checkCameraAccess: () => Promise<PermissionType>
  requestCameraPermission: () => Promise<boolean>
  openSettings: () => void
}
let permissionsTools: PermissionsTools | null = null
try {
  permissionsTools = NativeModules.PermissionsManager
} catch (error) {
  console.log(error);
  
}
export default permissionsTools